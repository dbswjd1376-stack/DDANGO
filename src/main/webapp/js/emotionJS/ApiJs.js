const music = document.getElementById("music");
const tracks = document.getElementById("music-tracks");
const statusText = document.getElementById("music-status");
const player = document.getElementById("music-player");
const playlists = document.getElementById("music-playlists");
const playlistStatus = document.getElementById("playlist-status");

async function loadStoredPlaylists(moodCodes, genreCode) {
    playlists.replaceChildren();
    tracks.replaceChildren();
    statusText.textContent = "";
    playlistStatus.textContent = "저장된 플리를 찾는 중…";

    try {
        const params = new URLSearchParams({ genre: genreCode });

        // mood=unrequited-love&mood=loneliness처럼 같은 이름으로 여러 번 보내요.
        moodCodes.forEach((code) => params.append("mood", code));

        const results = await fetchMusic("/db-playlists", params);

        for (const playlist of results) {
            const item = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = playlist.title;
            button.addEventListener("click", () => loadStoredTracks(playlist));
            item.appendChild(button);
            playlists.appendChild(item);
        }

        playlistStatus.textContent = results.length
            ? "플리를 선택해 주세요."
            : "이 감정과 장르 조합으로 저장된 플리가 없어요.";
    } catch (error) {
        playlistStatus.textContent = error.message;
    }
}

let trackRequest = 0;

async function loadStoredTracks(playlist) {
    const request = ++trackRequest;
    tracks.replaceChildren();
    statusText.textContent = playlist.title + " 곡을 불러오는 중…";

    try {
        const rows = await fetchMusic("/db-playlist-tracks", {
            playlistId: playlist.playlistId
        });
        if (request !== trackRequest) return;

        // 기존 playFromTrack()이 쓰는 song.artist.name 형태에 맞춰요.
        const songs = rows.map((row) => ({
            ...row,
            artist: { name: row.artistName }
        }));

        songs.forEach((song, index) => {
            const item = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";

            if (song.imageUrl?.startsWith("https://")) {
                const image = document.createElement("img");
                image.src = song.imageUrl;
                image.alt = "";
                image.width = 64;
                image.height = 64;
                image.loading = "lazy";
                button.appendChild(image);
            }

            button.append(song.name + " — " + song.artist.name);
            button.addEventListener("click", () => playFromTrack(songs, index));
            item.appendChild(button);
            tracks.appendChild(item);
        });

        statusText.textContent = songs.length
            ? playlist.title + " · " + songs.length + "곡"
            : "이 플리에 저장된 곡이 없어요.";
    } catch (error) {
        if (request === trackRequest) statusText.textContent = error.message;
    }
}
// API 요청 function
async function fetchMusic(path, params) {
    const url = music.dataset.api + path + "?" + new URLSearchParams(params);
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("요청 실패 (HTTP " + response.status + ")");
    }

    const data = await response.json();
    if (data.error) {
        throw new Error(data.message || "API 요청에 실패했어요.");
    }

    return data;
}
async function loadTracks(moodCode, genreCode) {
    tracks.replaceChildren();
    statusText.textContent = "Last.fm 추천곡을 불러오는 중…";

    try {
        // Java가 세부 감정 코드를 Last.fm 태그로 바꿔서 검색
        // Servlet에 감정과 장르를 각각 요청
// 예: mood=unrequited-love → sad, genre=jpop → j-pop
        const [moodData, genreData] = await Promise.all([
            fetchMusic("/recommend", { mood: moodCode }),
            fetchMusic("/recommend", { genre: genreCode })
        ]);

        const moodSongs = moodData.tracks?.track ?? [];
        const genreSongs = genreData.tracks?.track ?? [];

// 장르 목록의 곡 주소를 모아 감정 목록에서도 같은 곡을 찾음
        // 감정 인기곡 목록에 들어 있는 곡 주소를 모아
        const moodTrackUrls = new Set(
            moodSongs.map((song) => song.url).filter(Boolean)
        );

// 선택 장르 안에서 감정 목록에도 있는 곡을 먼저 보기
        const matchedSongs = genreSongs.filter((song) => moodTrackUrls.has(song.url));
        const otherGenreSongs = genreSongs.filter((song) => !moodTrackUrls.has(song.url));
        const songs = [...matchedSongs, ...otherGenreSongs];
        for (const [index, song] of songs.entries()) {
            const item = document.createElement("li");
            const card = document.createElement("button");
            card.type = "button";

            // 이미지가 있으면 large 크기를 우선 사용
            const imageUrl = song.image?.find(
                (image) => image.size === "large"
            )?.["#text"];

            if (imageUrl?.startsWith("https://")) {
                const image = document.createElement("img");
                image.src = imageUrl;
                image.alt = "";
                image.width = 96;
                image.height = 96;
                image.loading = "lazy";
                card.appendChild(image);
            }

            const title = document.createElement("strong");
            title.textContent = song.name;

            const artist = document.createElement("span");
            artist.textContent = song.artist.name;

            // 카드를 누른 곡만 YouTube에서 검색
            card.addEventListener("click", () => playFromTrack(songs, index));
            card.append(title, " — ", artist);

            item.appendChild(card);
            tracks.appendChild(item);
        }

        statusText.textContent = songs.length
            ? ""
            : "이 감정과 장르의 인기곡 목록에 공통으로 들어 있는 곡이 없어요.";
    } catch (error) {
        statusText.textContent = "Last.fm 추천 실패 (" + error.message + ")";
    }
    if (!songs.length) {
        statusText.textContent = "선택한 장르의 곡을 가져오지 못했어요.";
    } else if (!matchedSongs.length) {
        statusText.textContent =
            "두 목록에 공통으로 들어 있는 곡이 없어 선택한 장르의 인기곡을 보여드려요.";
    } else {
        statusText.textContent = "감정에도 맞는 곡을 먼저 보여드려요.";
    }
}

async function loadPlaylists(searchText) {
    playlists.replaceChildren();
    playlistStatus.textContent = "플레이리스트를 찾는 중…";

    // 기존 Java Servlet에 조합한 검색어를 q로 보냄
    const data = await fetchMusic("/playlists", {
        q: searchText + " playlist"
    });

    for (const playlist of data.items ?? []) {
        const playlistId = playlist.id?.playlistId;
        if (!playlistId) continue;

        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = playlist.snippet.title;

        // 플리 제목을 누르면 기존 YouTube 플레이어에서 열기
        button.addEventListener("click", () => {
            // 플리 전체를 열면 YouTube 플레이어가 다음 곡을 이어서 재생해요.
            player.src = "https://www.youtube.com/embed?listType=playlist&list="
                + encodeURIComponent(playlistId);
            player.hidden = false;
            playlistStatus.textContent = "▶를 누르면 플리 순서대로 재생돼요.";
        });

        item.appendChild(button);
        playlists.appendChild(item);
    }

    playlistStatus.textContent = playlists.childElementCount
        ? ""
        : "이 조합에 맞는 플레이리스트를 찾지 못했어요.";
}

// last.fm track 목록 받는 API 값 function
async function loadVideo(track) {
    statusText.textContent = "YouTube 영상을 찾는 중…";

    try {
        const query = track.artist.name + " " + track.name;
        const data = await fetchMusic("/video", { q: query });
        const videoId = data.items?.[0]?.id?.videoId;

        // VideoId 값 없을 경우 Error
        if (!videoId) {
            throw new Error("재생 가능한 영상을 찾지 못했어요.");
        }

        player.src = "https://www.youtube.com/embed/" + encodeURIComponent(videoId);
        player.hidden = false;
        statusText.textContent = "플레이어에서 ▶를 눌러 주세요.";
    } catch (error) {
        statusText.textContent = error.message;
    }
}

const moodButtons = [...music.querySelectorAll("button[data-mood]")];
const genreButtons = [...music.querySelectorAll("button[data-genre]")];
const targetMoodButton = document.getElementById("toggle-target-mood");
const targetMoodPanel = document.getElementById("target-mood-panel");
const targetMood = document.getElementById("target-mood");

moodButtons.forEach((button) => {
    // 현재 감정에서 제외한 항목도 목표 감정으로 선택
    const option = new Option(button.textContent.trim(), button.dataset.mood);
    targetMood.add(option);
});

targetMoodButton.addEventListener("click", () => {
    targetMoodPanel.hidden = !targetMoodPanel.hidden;
    targetMoodButton.setAttribute("aria-expanded", String(!targetMoodPanel.hidden));

    if (!targetMoodPanel.hidden) {
        targetMood.focus();
    }
});

// 목표가 바뀌면 이전 추천 목록과 조합 순서를 초기화
targetMood.addEventListener("change", resetRecommendations);

const recommendButton = document.getElementById("recommend-playlists");
const resetButton = document.getElementById("reset-music-filters");
const filterStatus = document.getElementById("music-filter-status");
const playlistQuery = document.getElementById("music-playlist-query");

let nextPairIndex = 0;

function updateRemaining() {
    // hidden이 false인 버튼만 아직 남아 있는 후보
    const moodCount = moodButtons.filter((button) => !button.hidden).length;
    const genreCount = genreButtons.filter((button) => !button.hidden).length;

    filterStatus.textContent =
        "남은 감정 " + moodCount + "개 · 남은 장르 " + genreCount + "개";
}

function resetRecommendations() {
    // 후보가 달라지면 새 조합의 첫 번째부터 추천
    tracks.replaceChildren();
    statusText.textContent = "";
    recommendButton.textContent = "플리 추천받기";
    playlistQuery.textContent = "";
    playlists.replaceChildren();
    playlistStatus.textContent = "";
}

function registerExclusion(buttons, label) {
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const remaining = buttons.filter((candidate) => !candidate.hidden);

            // 감정과 장르가 각각 하나 이상 있어야 조합
            if (remaining.length <= 1) {
                filterStatus.textContent = label + "은(는) 하나 이상 남겨 주세요.";
                return;
            }

            button.hidden = true;
            resetRecommendations();
            updateRemaining();
        });
    });
}

registerExclusion(moodButtons, "감정");
registerExclusion(genreButtons, "장르");

resetButton.addEventListener("click", () => {
    [...moodButtons, ...genreButtons].forEach((button) => {
        button.hidden = false;
    });

    targetMood.value = "";
    targetMoodPanel.hidden = true;
    targetMoodButton.setAttribute("aria-expanded", "false");

    resetRecommendations();
    updateRemaining();
});

recommendButton.addEventListener("click", async () => {
    // 목표 감정이 있으면 그 감정을, 없으면 남은 감정 전부를 사용해요.
    const moodCodes = targetMood.value
        ? [targetMood.value]
        : moodButtons.filter((button) => !button.hidden)
            .map((button) => button.dataset.mood);

    const genres = genreButtons.filter((button) => !button.hidden);

    if (!moodCodes.length || genres.length !== 1) {
        playlistStatus.textContent = "감정을 하나 이상, 장르를 하나 남겨 주세요.";
        return;
    }

    playlistQuery.textContent = "";
    await loadStoredPlaylists(moodCodes, genres[0].dataset.genre);
});

updateRemaining();

let playbackRequest = 0;
let youtubeApiReady;
let youtubePlayerReady;
let activePlayback;
const videoSearches = new Map();

function getYouTubeApi() {
    if (window.YT?.Player) return Promise.resolve();
    if (!youtubeApiReady) {
        youtubeApiReady = new Promise((resolve, reject) => {
            const previous = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => {
                resolve();
                if (typeof previous === "function") previous();
            };
            const script = document.createElement("script");
            script.src = "https://www.youtube.com/iframe_api";
            script.onerror = () => {
                script.remove();
                reject(new Error("YouTube 플레이어를 불러오지 못했어요."));
            };
            document.head.appendChild(script);
        }).catch((error) => {
            youtubeApiReady = undefined;
            throw error;
        });
    }
    return youtubeApiReady;
}

function searchVideo(song) {
    const query = song.artist.name + " " + song.name;
    if (!videoSearches.has(query)) {
        const search = fetchMusic("/video", { q: query })
            .then((data) => {
                const id = data.items?.[0]?.id?.videoId;
                if (!id) throw new Error("이 곡의 재생 가능한 영상을 찾지 못했어요.");
                return id;
            })
            .catch((error) => {
                videoSearches.delete(query);
                throw error;
            });
        videoSearches.set(query, search);
    }
    return videoSearches.get(query);
}

function getPlaybackPlayer(videoId) {
    if (!youtubePlayerReady) {
        const params = new URLSearchParams({
            enablejsapi: "1",
            origin: location.origin
        });
        player.allow = "autoplay; encrypted-media";
        player.src = "https://www.youtube.com/embed/" + encodeURIComponent(videoId) + "?" + params;
        player.hidden = false;
        youtubePlayerReady = new Promise((resolve) => {
            new window.YT.Player(player, {
                events: {
                    onReady: (event) => resolve(event.target),
                    onStateChange: (event) => {
                        if (event.data !== window.YT.PlayerState.ENDED || !activePlayback) return;
                        const { songs, index } = activePlayback;
                        playFromTrack(songs, index + 1);
                    },
                    onAutoplayBlocked: () => {
                        if (activePlayback) statusText.textContent = "플레이어에서 ▶를 눌러 주세요.";
                    }
                }
            });
        });
    }
    return youtubePlayerReady;
}

async function playFromTrack(songs, index) {
    const request = ++playbackRequest;
    activePlayback = undefined;
    if (index >= songs.length) {
        statusText.textContent = "플레이리스트 재생이 끝났어요.";
        return;
    }

    statusText.textContent = "재생할 영상을 찾는 중…";
    try {
        const song = songs[index];
        const [, videoId] = await Promise.all([getYouTubeApi(), searchVideo(song)]);
        if (request !== playbackRequest) return;
        const youtube = await getPlaybackPlayer(videoId);
        if (request !== playbackRequest) return;

        activePlayback = { songs, index };
        youtube.loadVideoById(videoId);
        statusText.textContent = song.name + " — " + song.artist.name;
    } catch (error) {
        if (request === playbackRequest) {
            statusText.textContent = "재생을 시작하지 못했어요. " + error.message;
        }
    }
}

(() => {
    const music = document.getElementById("music");
    const filters = music.querySelector(".music-filters");
    const buttons = [...filters.querySelectorAll("button[data-mood], button[data-genre]")];
    const targetToggle = music.querySelector("#toggle-target-mood");
    const targetPanel = music.querySelector("#target-mood-panel");
    const targetMood = music.querySelector("#target-mood");

    for (const button of buttons) {
        if (button.dataset.mood) {
            targetMood.add(new Option(button.textContent.trim(), button.dataset.mood));
        }
    }

    filters.addEventListener("click", (event) => {
        const button = event.target.closest("button[aria-pressed]");
        if (button) {
            const selected = button.getAttribute("aria-pressed") === "true";
            button.setAttribute("aria-pressed", String(!selected));
        }
    });

    targetToggle.addEventListener("click", () => {
        targetPanel.hidden = !targetPanel.hidden;
        targetToggle.setAttribute("aria-expanded", String(!targetPanel.hidden));
        if (!targetPanel.hidden) targetMood.focus();
    });

    music.querySelector("#reset-music-filters").addEventListener("click", () => {
        for (const button of buttons) {
            button.setAttribute("aria-pressed", "true");
        }
        targetMood.value = "";
        targetPanel.hidden = true;
        targetToggle.setAttribute("aria-expanded", "false");
    });
})();