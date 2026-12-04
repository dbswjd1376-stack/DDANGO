const music = document.getElementById("music");
const tracks = document.getElementById("music-tracks");
const statusText = document.getElementById("music-status");
const player = document.getElementById("music-player");
const playlists = document.getElementById("music-playlists");
const playlistStatus = document.getElementById("playlist-status");

const playlistDetail = document.getElementById("music-playlist-detail");
const selectedPlaylist = document.getElementById("music-selected-playlist");
const selectedPlaylistCover = document.getElementById("music-selected-cover");
const backToPlaylists = document.getElementById("music-back-to-playlists");
let playlistRequest = 0;
let openedCard;
let playlistCoverJob = Promise.resolve();
let coverSearchPausedUntil = 0;

function loadMissingPlaylistCovers(queries, request) {
    playlistCoverJob = playlistCoverJob.then(async () => {
        let searched = false;
        for (const query of new Set(queries)) {
            if (request !== playlistRequest || Date.now() < coverSearchPausedUntil) return;
            if (!query || readPlaylistThumbnails().some((entry) => entry.query === query)) continue;
            if (searched) {
                await new Promise((resolve) => setTimeout(resolve, 1800));
                if (request !== playlistRequest || Date.now() < coverSearchPausedUntil) return;
            }
            searched = true;
            try {
                // Use the same search promise as playback, but do not start the player.
                await searchVideoByQuery(query);
            } catch (error) {
                if (error.httpStatus === 429 || error.httpStatus === 403 || error.httpStatus >= 500) {
                    coverSearchPausedUntil = Date.now() + Math.max(60000, error.retryAfterMs || 0);
                    return;
                }
                // When there is no matching video, leave this card's fallback artwork.
            }
        }
    });
}

const playlistTitlePatterns = [
    (mood) => mood + "이 머무는 밤",
    (mood) => mood + "에 물드는 시간",
    (mood) => mood + "을 닮은 산책",
    (mood) => "혼자 듣는 " + mood,
    (mood) => mood + "을 꺼내는 새벽",
    (mood) => mood + "을 안고 걷는 길",
    (mood) => mood + "이 번지는 창가",
    (mood) => mood + "의 잔상",
    (mood) => mood + "과 함께한 하루",
    (mood) => mood + "을 담아 둔 노래",
    (mood) => mood + "을 적어 둔 밤",
    (mood) => mood + "이 남긴 온도"
];
const thumbnailStorageKey = "ddango.playlist-thumbnails.v1";
const thumbnailMaxAge = 7 * 24 * 60 * 60 * 1000;

function readPlaylistThumbnails() {
    try {
        const saved = JSON.parse(localStorage.getItem(thumbnailStorageKey) || "[]");
        return Array.isArray(saved) ? saved.filter((entry) =>
            entry && Date.now() - entry.savedAt < thumbnailMaxAge
            && entry.url?.startsWith("https://i.ytimg.com/")) : [];
    } catch {
        return [];
    }
}

function setPlaylistCover(cover, urls) {
    const choices = [...new Set(urls.filter((url) => url?.startsWith("https://")))];
    cover.querySelector("img")?.remove();
    if (!choices.length) return;

    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => {
        choices.shift();
        if (choices.length) image.src = choices[0];
        else image.remove();
    });
    image.src = choices[0];
    cover.appendChild(image);
}

function rememberPlaylistThumbnail(query, thumbnail) {
    if (!thumbnail?.startsWith("https://i.ytimg.com/")) return;
    const entries = readPlaylistThumbnails().filter((entry) => entry.query !== query);
    entries.unshift({ query, url: thumbnail, savedAt: Date.now() });
    try {
        localStorage.setItem(thumbnailStorageKey, JSON.stringify(entries.slice(0, 60)));
    } catch {
        // The open card can still use the thumbnail when storage is unavailable.
    }
    music.querySelectorAll(".music-playlist-cover[data-track-query]").forEach((cover) => {
        if (cover.dataset.trackQuery === query) {
            setPlaylistCover(cover, [thumbnail, cover.dataset.fallbackCover]);
        }
    });
}

function displayPlaylist(playlist, moodLabels, genreCode, index) {
    const moodLabel = moodLabels.length > 2 ? "지금의 기분" : moodLabels.join("과 ");
    const genre = genreButtons.find((button) => button.dataset.genre === genreCode);
    const slot = Number(playlist.displayOrder) || index + 1;
    const generated = /^(?:[a-z-]+\s*\+\s*)*(?:[a-z-]+\s+)?(?:jpop|kpop|pop|hiphop|ballad)\s+\d{1,2}$/i
        .test(playlist.title);
    return {
        ...playlist,
        title: generated ? playlistTitlePatterns[(slot - 1) % playlistTitlePatterns.length](moodLabel) : playlist.title,
        genreLabel: genre?.textContent.trim() || genreCode,
        slot,
        firstTrackQuery: playlist.firstArtist && playlist.firstTrackName
            ? playlist.firstArtist + " " + playlist.firstTrackName : ""
    };
}

function playlistCardContent(playlist) {
    const cover = document.createElement("span");
    cover.className = "music-playlist-cover";
    cover.style.setProperty("--cover-hue", String((playlist.slot * 41 + 175) % 360));
    cover.style.setProperty("--cover-angle", (110 + playlist.slot * 17) + "deg");
    cover.setAttribute("aria-hidden", "true");
    cover.dataset.trackQuery = playlist.firstTrackQuery;
    cover.dataset.fallbackCover = playlist.coverUrl || "";

    const cached = readPlaylistThumbnails().find((entry) => entry.query === playlist.firstTrackQuery);
    setPlaylistCover(cover, [cached?.url, playlist.coverUrl]);

    const title = document.createElement("strong");
    title.className = "music-playlist-title";
    title.textContent = playlist.title;

    const genre = document.createElement("span");
    genre.className = "music-playlist-genre";
    genre.textContent = playlist.genreLabel;
    return [cover, title, genre];
}
function closePlaylistDetail(restoreFocus = false) {
    ++playbackRequest;
    activePlayback = undefined;
    youtubePlayerReady?.then((youtube) => {
        if (!activePlayback) youtube.pauseVideo();
    });
    player.hidden = true;
    tracks.replaceChildren();
    statusText.textContent = "";
    playlistDetail.hidden = true;
    selectedPlaylist.replaceChildren();
    selectedPlaylistCover.replaceChildren();
    playlists.hidden = false;
    playlistStatus.hidden = false;

    if (restoreFocus) openedCard?.focus();
    openedCard = undefined;
}

backToPlaylists.addEventListener("click", () => closePlaylistDetail(true));

function shuffleTracks(items) {
    const shuffled = items.slice();
    for (let index = shuffled.length - 1; index > 0; index--) {
        const pick = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[pick]] = [shuffled[pick], shuffled[index]];
    }
    return shuffled;
}

function samplePlaylistTracks(candidates) {
    const groups = new Map();
    const pickedKeys = new Set();
    const pickedSongs = new Set();
    const rows = [];

    for (const track of shuffleTracks(candidates)) {
        for (const mood of track.moodCodes.split(",")) {
            if (!groups.has(mood)) groups.set(mood, []);
            groups.get(mood).push(track);
        }
    }

    // 각 감정에서 번갈아 뽑되 후보가 적은 감정에 먼저 기회를 줘요.
    const queues = shuffleTracks([...groups.values()]).sort((a, b) => a.length - b.length);
    while (rows.length < 20 && queues.length) {
        const queue = queues.shift();
        while (queue.length) {
            const track = queue.pop();
            const song = JSON.stringify([track.artistName.trim().toLowerCase(), track.name.trim().toLowerCase()]);
            if (pickedKeys.has(track.trackKey) || pickedSongs.has(song)) continue;
            pickedKeys.add(track.trackKey);
            pickedSongs.add(song);
            rows.push(track);
            break;
        }
        if (queue.length) queues.push(queue);
    }
    return shuffleTracks(rows);
}

async function loadStoredPlaylists(selectedMoods, genreCode) {
    const moodLabels = selectedMoods.map((button) => button.textContent.trim());
    const request = ++playlistRequest;
    closePlaylistDetail();
    playlists.replaceChildren();
    tracks.replaceChildren();
    statusText.textContent = "";
    playlistStatus.textContent = "감정에 맞는 플리를 만드는 중…";

    try {
        const params = new URLSearchParams({ genre: genreCode, mode: "random" });

        // mood=unrequited-love&mood=loneliness처럼 같은 이름으로 여러 번 보내요.
        selectedMoods.forEach((button) => {
            params.append("mood", button.dataset.mood);
            if (button.dataset.tag) params.append("tag", button.dataset.tag);
        });

        const data = await fetchMusic("/db-playlists", params);
        const selectedCodes = new Set(params.getAll("mood"));
        const candidates = data.filter((track) => selectedCodes.has(track.moodCodes));
        if (request !== playlistRequest) return;

        const coverQueries = [];
        const playlistCount = candidates.length ? 10 : 0;
        const tracksPerPlaylist = Math.min(20, candidates.length);
        for (let index = 0; index < playlistCount; index++) {
            const start = Math.floor(index * candidates.length / playlistCount);
            const rows = Array.from({ length: tracksPerPlaylist }, (_, offset) =>
                candidates[(start + offset) % candidates.length]
            );
            const first = rows[0];
            const playlist = displayPlaylist({
                title: genreCode + " " + (index + 1),
                firstTrackName: first.name,
                firstArtist: first.artistName,
                coverUrl: first.imageUrl
            }, moodLabels, genreCode, index);
            coverQueries.push(playlist.firstTrackQuery);
            const item = document.createElement("li");
            const button = document.createElement("button");
            button.type = "button";
            button.className = "music-playlist-card";
            button.setAttribute("aria-label", playlist.title + " 재생");
            button.append(...playlistCardContent(playlist));
            button.addEventListener("click", () => {
                closePlaylistDetail();
                openedCard = button;
                const shuffledTracks = samplePlaylistTracks(candidates);
                const firstTrack = shuffledTracks[0];
                const [cover, ...description] = playlistCardContent({
                    ...playlist,
                    firstTrackQuery: firstTrack.artistName + " " + firstTrack.name,
                    coverUrl: firstTrack.imageUrl
                });
                selectedPlaylistCover.replaceChildren(cover);
                selectedPlaylist.replaceChildren(...description);
                playlists.hidden = true;
                playlistStatus.hidden = true;
                playlistDetail.hidden = false;
                backToPlaylists.focus();
                showRecommendedTracks(playlist, shuffledTracks);
            });
            item.appendChild(button);
            playlists.appendChild(item);
        }

        playlistStatus.textContent = playlistCount
            ? "플리를 선택해 주세요."
            : "남겨 둔 감정과 장르에 맞는 곡이 없어요.";
        loadMissingPlaylistCovers(coverQueries, request);
    } catch (error) {
        if (request === playlistRequest) playlistStatus.textContent = error.message;
    }
}

let currentTracks = [];

function getSelectedMyPlaylistId() {
    return document.getElementById("my-playlist-select")?.value || "";
}

document.getElementById("add-all-tracks")?.addEventListener("click", async () => {
    const addAllButton = document.getElementById("add-all-tracks");
    const destinationPlaylistId = Number(getSelectedMyPlaylistId());
    const trackKeys = currentTracks.map((song) => song.trackKey).filter(Boolean);

    if (!Number.isSafeInteger(destinationPlaylistId) || destinationPlaylistId < 1 || trackKeys.length === 0) {
        statusText.textContent = "저장할 플레이리스트나 수록곡을 확인해 주세요.";
        return;
    }

    addAllButton.disabled = true;
    try {
        const response = await fetch(music.dataset.api.replace("/api/music", "") + "/plMApi-c", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=UTF-8" },
            body: JSON.stringify({
                playlistId: destinationPlaylistId,
                trackKeys
            })
        });

        if (!response.ok) {
            throw new Error("수록곡 전체 추가 실패 (HTTP " + response.status + ")");
        }
        statusText.textContent = "수록곡 전체(" + trackKeys.length + "곡)를 내 플레이리스트에 추가했어요.";
    } catch (error) {
        statusText.textContent = error.message;
    } finally {
        addAllButton.disabled = false;
    }
});

function showRecommendedTracks(playlist, rows) {
    tracks.replaceChildren();
    // 기존 playFromTrack()이 쓰는 song.artist.name 형태에 맞춰요.
    const songs = rows.map((row) => ({
        ...row,
        artist: { name: row.artistName }
    }));
    currentTracks = songs;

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

        const label = document.createElement("span");
        label.textContent = song.name + " — " + song.artist.name;
        if (song.releaseDate) {
            const date = document.createElement("small");
            date.style.display = "block";
            date.textContent = "발매 " + song.releaseDate;
            label.appendChild(date);
        }
        if (song.moodCodes) {
            const moods = document.createElement("small");
            moods.style.display = "block";
            moods.textContent = song.moodCodes.split(",").map((code) => {
                const mood = moodButtons.find((candidate) => candidate.dataset.mood === code);
                return mood?.textContent.trim() || code;
            }).join(" · ");
            label.appendChild(moods);
        }
        button.append(label);
        button.addEventListener("click", () => playFromTrack(songs, index));
        const row = document.createElement("div");
        row.className = "music-track-row";

        const addButton = document.createElement("button");
        addButton.type = "button";
        addButton.className = "music-add-button";
        addButton.textContent = "+";
        addButton.setAttribute("aria-label", song.name + " 내 플레이리스트에 추가");

        addButton.addEventListener("click", async () => {
            // 내 플리 선택 드롭다운(#my-playlist-select)에서 선택된 p_id 조회
            const destinationPlaylistId = Number(getSelectedMyPlaylistId());
            if (!Number.isSafeInteger(destinationPlaylistId)
                    || destinationPlaylistId < 1 || !song.trackKey) {
                statusText.textContent = "저장할 플레이리스트나 곡을 확인해 주세요.";
                return;
            }

            addButton.disabled = true;
            try {
                const response = await fetch(music.dataset.api.replace("/api/music", "") + "/plMApi-c", {
                    method: "POST",
                    headers: { "Content-Type": "application/json; charset=UTF-8" },
                    body: JSON.stringify({
                        playlistId: destinationPlaylistId,
                        trackKey: song.trackKey
                    })
                });

                if (!response.ok) {
                    throw new Error("곡 추가 실패 (HTTP " + response.status + ")");
                }
                statusText.textContent = "내 플레이리스트에 추가했어요.";
            } catch (error) {
                statusText.textContent = error.message;
            } finally {
                addButton.disabled = false;
            }
        });

        row.append(button, addButton);
        item.appendChild(row);
        tracks.appendChild(item);
    });

    statusText.textContent = playlist.title + " · 감정 랜덤 " + songs.length + "곡";
    void playFromTrack(songs, 0);
}
// API 요청 function
async function fetchMusic(path, params) {
    const url = music.dataset.api + path + "?" + new URLSearchParams(params);
    const response = await fetch(url);

    if (!response.ok) {
        const error = new Error("요청 실패 (HTTP " + response.status + ")");
        error.httpStatus = response.status;
        const retryAfter = response.headers.get("Retry-After");
        if (retryAfter) {
            const seconds = Number(retryAfter);
            error.retryAfterMs = Number.isFinite(seconds)
                ? seconds * 1000 : Math.max(0, Date.parse(retryAfter) - Date.now());
        }
        throw error;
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

function isSelected(button) {
    return button.getAttribute("aria-pressed") === "true";
}
const moodGroups = [...music.querySelectorAll("[data-mood-group]")].map((group) => ({
    label: group.querySelector("h3").textContent.trim(),
    toggle: group.querySelector(".music-mood-group-toggle"),
    moods: [...group.querySelectorAll("button[data-mood]")]
}));

function updateMoodGroups() {
    for (const { label, toggle, moods } of moodGroups) {
        const remaining = moods.filter(isSelected).length;
        const action = remaining ? "전체 빼기" : "전체 다시 넣기";
        toggle.textContent = action;
        toggle.setAttribute("aria-label", label + " 감정 " + action);
        toggle.closest(".music-mood-group").classList.toggle("is-excluded", !remaining);
    }
}

for (const { label, toggle, moods } of moodGroups) {
    toggle.addEventListener("click", () => {
        const remaining = moods.filter(isSelected).length;
        const exclude = remaining > 0;

        // 추천에 사용할 감정을 최소 하나 남깁니다.
        if (exclude && moodButtons.filter(isSelected).length === remaining) {
            filterStatus.textContent = "감정을 하나 이상 남겨 주세요. " + label + "에서 개별 감정을 빼거나 다른 분류를 먼저 다시 넣을 수 있어요.";
            return;
        }

        for (const mood of moods) {
            mood.setAttribute("aria-pressed", String(!exclude));
        }

        resetRecommendations();
        updateRemaining();
    });
}

function selectedGenres() {
    return genreButtons.filter(isSelected);
}

function updateRemaining() {
    updateMoodGroups();
    const moodCount = moodButtons.filter(isSelected).length;
    const genreCount = selectedGenres().length;

    filterStatus.textContent =
        "남은 감정 " + moodCount + "개 · 남은 장르 " + genreCount + "개";
}

function resetRecommendations() {
    ++playlistRequest;
    closePlaylistDetail();
    // 후보가 달라지면 새 조합의 첫 번째부터 추천
    tracks.replaceChildren();
    statusText.textContent = "";
    recommendButton.textContent = "플리 추천받기";
    playlistQuery.textContent = "";
    playlists.replaceChildren();
    playlistStatus.textContent = "";
}

function registerFilterToggle(buttons, emptyMessage) {
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const selected = isSelected(button);
            if (selected && buttons.filter(isSelected).length === 1) {
                filterStatus.textContent = emptyMessage;
                return;
            }

            button.setAttribute("aria-pressed", String(!selected));
            resetRecommendations();
            updateRemaining();
        });
    });
}

registerFilterToggle(moodButtons, "감정을 하나 이상 남겨 주세요.");
registerFilterToggle(genreButtons, "장르는 하나 이상 남겨 주세요.");
resetButton.addEventListener("click", () => {
    [...moodButtons, ...genreButtons].forEach((button) => {
        button.setAttribute("aria-pressed", "true");
    });

    targetMood.value = "";
    targetMoodPanel.hidden = true;
    targetMoodButton.setAttribute("aria-expanded", "false");

    resetRecommendations();
    updateRemaining();
});

async function recommendForMoods(selectedMoods) {
    const genres = selectedGenres();

    if (!selectedMoods.length || genres.length !== 1) {
        playlistStatus.textContent = "감정을 하나 이상, 장르를 하나 남겨 주세요.";
        return;
    }

    const moodLabels = selectedMoods.map((button) => button.textContent.trim());
    playlistQuery.textContent = "추천 기준 · " + moodLabels.join(" · ")
        + " / " + genres[0].textContent.trim();
    await loadStoredPlaylists(selectedMoods, genres[0].dataset.genre);
}

recommendButton.addEventListener("click", () => {
    recommendForMoods(moodButtons.filter(isSelected));
});

document.getElementById("recommend-target-mood").addEventListener("click", () => {
    recommendForMoods(moodButtons.filter((button) => button.dataset.mood === targetMood.value));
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
    return searchVideoByQuery(song.artist.name + " " + song.name);
}

function searchVideoByQuery(query) {
    if (!videoSearches.has(query)) {
        const search = fetchMusic("/video", { q: query })
            .then((data) => {
                const video = data.items?.[0];
                const id = video?.id?.videoId;
                const thumbs = video?.snippet?.thumbnails;
                rememberPlaylistThumbnail(query,
                    thumbs?.high?.url || thumbs?.medium?.url || thumbs?.default?.url);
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
        player.hidden = false;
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

