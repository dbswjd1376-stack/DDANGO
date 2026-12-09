// 현재 선택한 카카오 도서 정보
let selectedBookTitle = "";
let selectedBookDescription = "";
let selectedBookQuote = "";




// 마지막으로 분석된 감정 코드 저장
let currentMoods = [];
let currentRecommendations = [];
// 현재 선택한 감정의 한글 이름
let currentMoodLabel = "";
let chapterData = [];
// 처음 접속했을 때 감정 분석 영역 숨기기
document.querySelector(".mood-section").style.display = "none";


// 처음 접속했을 때 분석 중 안내 문구 숨기기
document.getElementById("moodLoading").style.display = "none";
const initialResultsSection = document.getElementById("bookPlaylistResults");
if (initialResultsSection) {
    initialResultsSection.style.display = "none";
}
const playlistRequests = new WeakMap();

// 추천 방식 선택
function selectMode(mode, button) {

    // 선택한 추천 방식 저장
    document.getElementById("mode").value = mode;

    // 모든 버튼의 선택 효과 제거
    const buttons = document.querySelectorAll(".mode-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    // 선택한 버튼만 강조
    button.classList.add("active");

    // YOUR BOOK JOURNEY 갱신
    updateJourney();
}


// 현재 책 제목과 추천 방식을 화면에 표시
function updateJourney() {

    const title = document.getElementById("bookTitle").value.trim();
    const mode = document.getElementById("mode").value;

    // 책 제목이 비어 있으면 기본 문구
    const bookName = title === "" ? "책 선택 전" : title;

    // 추천 방식에 따른 문구
    const modeName = mode === "all" ? "전체 플리" : "챕터별 플리";

    // 화면에 출력
    document.getElementById("journeyText").textContent =
        bookName + " → " + modeName;
}


// 책 제목을 입력할 때마다 갱신
document.getElementById("bookTitle").addEventListener("input", updateJourney);


// 검색 버튼 클릭 시 AJAX 실행 (기존 검색 + 감정 분석)
document.getElementById("searchForm").addEventListener("submit", async function(event) {
    console.log("검색 시작 --")
    // 기본 페이지 이동 막기
    event.preventDefault();

    const form = this;
    const params = new URLSearchParams(new FormData(form));

    const title = document.getElementById("bookTitle").value.trim();
    const resultsSection = document.getElementById("bookPlaylistResults");
    const chapterContainer = document.getElementById("chapterPlaylistContainer");
    const listView = document.getElementById("book-playlist-list-view");
    const detail = document.getElementById("book-playlist-detail");

    // 이전 감정 및 플리 결과 초기화
    currentMoods = [];
    currentRecommendations = [];

    document.getElementById("moodResult").innerHTML = "";

    // 새로운 분석 전 감정 영역 숨기기
    document.querySelector(".mood-section").style.display = "none";

    // 분석 중 안내 문구 초기화
    document.getElementById("moodLoading").style.display = "none";

    // 이전 플리 결과 숨기기
    document.getElementById("playlistBox").style.display = "none";
    if (resultsSection) resultsSection.style.display = "none";
    if (chapterContainer) {
        chapterContainer.innerHTML = "";
        chapterContainer.style.display = "none";
    }
    if (listView) listView.hidden = true;
    if (detail) detail.hidden = true;
    document.getElementById("playlistMsg").textContent = "";
    document.getElementById("playlistList").innerHTML = "";
    document.getElementById("trackMsg").textContent = "";
    document.getElementById("trackList").innerHTML = "";
    console.log(form.action + "?" + params.toString())
    // 1) 기존 도서 검색
    // 보니까 현재 미완성 상태. -----------
    fetch(form.action + "?" + params.toString())
        .then(function(response) {
            return response.text();
        })
        .then(function(result) {
            console.log(result)
            document.getElementById("searchResult").innerHTML = result;
        })
        .catch(function(error) {
            console.log("검색 오류 : ", error);
        });
    // 3) 챕터별이면 db 저장된 이모션 조합으로 플리 추출
    // 2. 선택한 카카오 도서 정보 가져오기
    const selectedBook = window.selectedKakaoBook || {};

    selectedBookTitle = selectedBook.title || title;
    selectedBookDescription = selectedBook.description || "";

    // 인용문 입력값 가져오기
    selectedBookQuote = document.getElementById("bookQuote")?.value.trim() || "";
    // id가 bookQuote인 입력창을 찾아 그 값의 앞뒤 공백을 제거해서 selectedBookQuote에 저장, 입력창이 없거나 값이 비어 있으면 빈 문자열 ""을 저장



    if (document.getElementById("mode").value == 'chapter') {

        const base = form.action.replace("/book-search", "");

        const response = await fetch(
            `${base}/api/book?mode=chapter&title=${encodeURIComponent(title)}`
        );

        const chapters = await response.json();

        const container = document.getElementById("chapterPlaylistContainer");

        container.innerHTML = "";
        container.style.display = "block";

        document.getElementById("playlistBox").style.display = "block";
        if (resultsSection) resultsSection.style.display = "block";
        if (listView) listView.hidden = true;
        if (detail) detail.hidden = true;

        // 챕터별 데이터 저장
        chapterData = chapters.map(chapter => ({
            title: chapter.bcTitle,
            moods: chapter.emotions.map(mood => mood.nameEng)
        }));

        chapters.forEach((chapter, index) => {

            console.log(chapter)
            const moods = chapter.emotions.map(mood => mood.nameEng);

            // 챕터별 독립 영역 생성
            const chapterSection = document.createElement("section");
            chapterSection.className = "chapter-playlist-section";

            const heading = document.createElement("h3");
            heading.textContent = chapter.bcTitle || `Chapter ${index + 1}`;

            const msg = document.createElement("p");
            msg.className = "chapter-playlist-msg";

            const list = document.createElement("ul");
            list.className = "chapter-playlist-list";

            chapterSection.appendChild(heading);
            chapterSection.appendChild(msg);
            chapterSection.appendChild(list);

            container.appendChild(chapterSection);

            // 챕터별로 각각 플레이리스트 호출
            loadPlaylist({
                moods: moods,
                targetList: list,
                targetMsg: msg
            });

        });
    } else {
        // 2) 감정 분석
        /*        loadMood(title);*/

        // 3) 감정 분석
        loadMood(selectedBookTitle, selectedBookDescription, selectedBookQuote);
    }








});


// 감정 분석 요청
function loadMood(title, description, quote) {

    const box = document.getElementById("moodResult");
    const playlistBox = document.getElementById("playlistBox");
    const resultsSection = document.getElementById("bookPlaylistResults");
    const moodSection = document.querySelector(".mood-section");
    const loading = document.getElementById("moodLoading");

    currentMoods = [];
    currentRecommendations = [];

    box.innerHTML = "";

    if (!title) {
        moodSection.style.display = "none";
        playlistBox.style.display = "none";
        if (resultsSection) resultsSection.style.display = "none";
        loading.style.display = "none";
        return;
    }

    moodSection.style.display = "none";
    playlistBox.style.display = "none";
    if (resultsSection) resultsSection.style.display = "none";

    loading.textContent = "책의 분위기를 분석하고 있어요...";
    loading.style.display = "block";

    const base = document.getElementById("searchForm").action
        .replace("/book-search", "");

    const params = new URLSearchParams({
        title: title,
        description: description || "",
        quote: quote || ""
    });


    fetch(base + "/ai/mood?" + params.toString())
        // ase(서버 기본 주소)에 /ai/mood 경로를 붙이고, 그 뒤에 앞서 만든 params를 쿼리 문자열로 이어 붙여서 GET 요청을 서버로 보냄

        .then(function(res) {
            return res.json().then(function(data) {
                return {
                    ok: res.ok,
                    data: data
                };
            });
        })

        .then(function(r) {

            loading.style.display = "none";

            if (!r.ok) {
                console.error("감정 분석 HTTP 상태:", r.data);
                console.error("감정 분석 응답:", r.data.error);

                throw new Error(
                    r.data.error || "감정 분석에 실패했습니다."
                );
            }

            const recommendations = r.data.recommendations;

            // 추천 조합 3개인지 확인
            if (!Array.isArray(recommendations)
                || recommendations.length !== 3) {
                throw new Error("추천 조합 3개를 받아오지 못했어요.");
            }

            // 각 조합에 감정 태그가 1~2개 있는지 확인
            recommendations.forEach(function(recommendation) {

                if (!Array.isArray(recommendation.moods)
                    || recommendation.moods.length < 1
                    || recommendation.moods.length > 2) {

                    throw new Error(
                        "추천 " + (recommendations.indexOf(recommendation) + 1)
                        + "번 감정 개수 오류: "
                        + (recommendation.moods ? recommendation.moods.length : "배열 없음")
                        + "개"
                    );
                }
            });

            currentRecommendations = recommendations;

            console.log("AI 추천 결과:", currentRecommendations);

            // 기존 JSP의 추천 선택 요소 가져오기
            const options = document.querySelectorAll(".mood-option");

            if (options.length !== 3) {
                throw new Error("추천 선택 요소를 찾을 수 없습니다.");
            }

            // 기존 추천 선택 요소에 클릭 이벤트 연결
            options.forEach(function(option, index) {

                option.onclick = function() {
                    selectRecommendation(index);
                };

            });

            moodSection.style.display = "block";

            // 첫 번째 AI 기본 추천 자동 선택
            selectRecommendation(0);

        })

        .catch(function(error) {

            loading.style.display = "none";
            moodSection.style.display = "block";

            box.innerHTML = "";
            box.textContent = error.message;

            currentMoods = [];
            currentRecommendations = [];

            playlistBox.style.display = "none";
            if (resultsSection) resultsSection.style.display = "none";

            console.error("감정 분석 오류:", error);
        });
}


// 추천 조합 선택
function selectRecommendation(index) {

    const recommendation = currentRecommendations[index];

    if (!recommendation || !Array.isArray(recommendation.moods)) {
        console.error("선택한 추천 조합이 없습니다.", index);
        return;
    }

    // 감정 태그 1~2개인지 확인
    if (recommendation.moods.length < 1
        || recommendation.moods.length > 2) {
        console.error("감정 태그 개수가 올바르지 않습니다.");
        return;
    }

    const options = document.querySelectorAll(".mood-option");

    if (!options[index]) {
        console.error("추천 선택 요소를 찾을 수 없습니다.");
        return;
    }

    // 선택 상태 초기화
    options.forEach(function(option) {
        option.classList.remove("active");
    });

    options[index].classList.add("active");

    // 선택한 감정 조합 저장
    currentMoods = recommendation.moods.map(function(mood) {
        return mood.eng;
    });
    // 선택한 감저의 한글 이름 저장
    currentMoodLabel = recommendation.moods.map(function(mood) {
        return mood.kor;
    }).join("과 ");


    // 감정 태그 출력
    const box = document.getElementById("moodResult");
    box.innerHTML = "";

    recommendation.moods.forEach(function(mood) {

        const tag = document.createElement("span");

        tag.className = "mood-tag";
        tag.textContent = mood.kor;

        box.appendChild(tag);
    });

    console.log("선택한 추천:", index + 1);
    console.log("선택한 감정:", currentMoods);

    // 선택한 감정으로 플리 검색
    loadPlaylist();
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








function getBookPlaylistTitle(playlist, index) {

    const slot = Number(playlist.displayOrder) || index + 1;

    // DB에 저장된 기본 제목인지 확인
    const generated = /^(?:[a-z-]+\s*\+\s*)*(?:[a-z-]+\s+)?(?:jpop|kpop|pop|hiphop|ballad)\s+\d{1,2}$/i
        .test(playlist.title);

    // 기본 제목이면 감성적인 제목으로 변경
    if (generated) {
        return playlistTitlePatterns[
        (slot - 1) % playlistTitlePatterns.length
            ](currentMoodLabel);
    }

    // 이미 별도 제목이 있으면 그대로 사용
    return playlist.title;
}










// ===== 플리 추천 (팀원 API 호출) =====


// 팀원 API 주소 호출
function musicApi(path, params) {

    const base = document.getElementById("searchForm").action
        .replace("/book-search", "");

    const url = base + "/api/music" + path + "?" + params.toString();

    console.log("음악 API 요청 주소:", url);

    return fetch(url)
        .then(function(res) {

            // 응답 내용을 먼저 문자열로 읽기
            return res.text().then(function(body) {

                // HTTP 오류가 발생한 경우
                if (!res.ok) {

                    console.error("음악 API HTTP 오류:", res.status);
                    console.error("서버 응답 내용:", body);

                    let detail = body;

                    // 서버 응답이 JSON이면 error 또는 message 추출
                    try {
                        const errorData = JSON.parse(body);

                        detail = errorData.error || errorData.message || body;

                    } catch (e) {
                        // JSON이 아니면 원래 응답 내용 사용
                    }

                    throw new Error(
                        "요청 실패 (HTTP " + res.status + "): " + detail
                    );
                }

                // 정상 응답 JSON 변환
                try {
                    return JSON.parse(body);
                } catch (e) {
                    console.error("JSON 변환 오류:", body);
                    throw new Error("서버 응답을 JSON으로 변환할 수 없어요.");
                }
            });
        });
}



// ========================================
// 플레이리스트 커버 이미지 관리
// apiJs.js의 커버 기능을 도서 추천 페이지에 맞게 적용
// ========================================

const bookThumbnailStorageKey = "ddango.playlist-thumbnails.v1";
const bookThumbnailMaxAge = 7 * 24 * 60 * 60 * 1000;

// 저장된 유튜브 썸네일 가져오기
function readBookPlaylistThumbnails() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(bookThumbnailStorageKey) || "[]"
        );

        return Array.isArray(saved)
            ? saved.filter(entry =>
                entry &&
                Date.now() - entry.savedAt < bookThumbnailMaxAge &&
                entry.url?.startsWith("https://i.ytimg.com/")
            )
            : [];
    } catch (error) {
        return [];
    }
}

// 커버 이미지 출력
function setBookCardCover(cover, urls) {
    const choices = [...new Set(
        urls.filter(url => url?.startsWith("https://"))
    )];

    cover.querySelector("img")?.remove();

    if (!choices.length) return;

    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";

    image.addEventListener("error", function() {
        choices.shift();

        if (choices.length) {
            image.src = choices[0];
        } else {
            image.remove();
        }
    });

    image.src = choices[0];
    cover.appendChild(image);
}

// 검색한 썸네일 저장
function rememberBookPlaylistThumbnail(query, thumbnail) {


    console.log("[커버 저장] 함수 실행");
    console.log("[커버 저장] 검색어:", query);
    console.log("[커버 저장] 썸네일:", thumbnail);


    if (!thumbnail?.startsWith("https://i.ytimg.com/")) return;

    const entries = readBookPlaylistThumbnails()
        .filter(entry => entry.query !== query);

    entries.unshift({
        query: query,
        url: thumbnail,
        savedAt: Date.now()
    });

    try {
        localStorage.setItem(
            bookThumbnailStorageKey,
            JSON.stringify(entries.slice(0, 60))
        );

        console.log("[커버 저장 성공]");
        console.log(
            "저장된 데이터:",
            localStorage.getItem(bookThumbnailStorageKey)
        );
    } catch (error) {
        // 저장 실패해도 현재 화면의 커버는 표시 가능
    }

    /*document.querySelectorAll(
        "#playlistList .music-playlist-cover[data-track-query]"
    ).forEach(cover => {*/
    document.querySelectorAll(
        ".music-playlist-cover[data-track-query]"
    ).forEach(cover => {
        if (cover.dataset.trackQuery === query) {
            setBookCardCover(
                cover,
                [thumbnail, cover.dataset.fallbackCover]
            );
        }
    });

}

// 커버가 없는 플레이리스트의 유튜브 썸네일 검색
let bookCoverJob = Promise.resolve();
let bookCoverSearchPausedUntil = 0;
/*
function loadMissingBookPlaylistCovers(queries, request) {*/
function loadMissingBookPlaylistCovers(queries, list, request) {

    console.log("[커버 검색 시작]");
    console.log("[커버 검색 대상]", queries);

    bookCoverJob = bookCoverJob.then(async function() {

        let searched = false;

        for (const query of new Set(queries)) {

            // 해당 챕터 또는 플리 목록의 최신 요청인지 확인
            if (
                request !== playlistRequests.get(list) ||
                Date.now() < bookCoverSearchPausedUntil
            ) {
                console.log("[커버 검색 중단] 이전 요청");
                return;
            }

            if (
                !query ||
                readBookPlaylistThumbnails().some(
                    entry => entry.query === query
                )
            ) {
                continue;
            }

            if (searched) {
                await new Promise(resolve =>
                    setTimeout(resolve, 1800)
                );

                if (
                    request !== playlistRequests.get(list) ||
                    Date.now() < bookCoverSearchPausedUntil
                ) {
                    return;
                }
            }

            searched = true;

            try {

                const parts = query.split(" ");
                const artistName = parts.shift();
                const trackName = parts.join(" ");

                console.log("[유튜브 검색 요청]", query);

                const result = await searchBookVideo({
                    artist: { name: artistName },
                    name: trackName
                });

                // 검색 도중 새로운 요청이 들어왔는지 재확인
                if (
                    request !== playlistRequests.get(list)
                ) {
                    return;
                }

                console.log("[유튜브 검색 결과]", result);

                rememberBookPlaylistThumbnail(
                    query,
                    result.thumbnail
                );

            } catch (error) {
                console.error(
                    "[커버 이미지 검색 실패]",
                    query,
                    error
                );
            }
        }
    });
}







// 플레이리스트 요청 상태 관리
let playlistRequest = 0;
let trackRequest = 0;
let currentBookTracks = [];

// 모드 판단 후 초기화여부 제어
let clearOn = true;


function loadPlaylist(options = {}) {

    const isChapter = !!options.targetList;

    const box = document.getElementById("playlistBox");
    const resultsSection = document.getElementById("bookPlaylistResults");
    const chapterContainer = document.getElementById("chapterPlaylistContainer");

    const listView = document.getElementById("book-playlist-list-view");
    const detail = document.getElementById("book-playlist-detail");

    const list = options.targetList ||
        document.getElementById("playlistList");

    const msg = options.targetMsg ||
        document.getElementById("playlistMsg");

    // 챕터별 감정 또는 기존 감정 사용
    const moods = options.moods || currentMoods;

    // 각 리스트마다 독립적인 요청 번호 관리
    const request = (playlistRequests.get(list) || 0) + 1;
    playlistRequests.set(list, request);

    const params = new URLSearchParams({
        genre: document.getElementById("genreSelect").value
    });

    moods.forEach(function(code) {
        params.append("mood", code);
    });

    if (!isChapter) {
        closeBookPlaylistDetail();

        if (chapterContainer) {
            chapterContainer.innerHTML = "";
            chapterContainer.style.display = "none";
        }
        listView.hidden = false;
        detail.hidden = true;

        list.innerHTML = "";
    } else {
        if (chapterContainer) chapterContainer.style.display = "block";
        if (listView) listView.hidden = true;
    }

    if (moods.length === 0) {
        msg.textContent = "";
        if (!isChapter) {
            box.style.display = "none";
            if (resultsSection) resultsSection.style.display = "none";
        }
        return;
    }

    box.style.display = "block";
    if (resultsSection) resultsSection.style.display = "block";

    msg.textContent = "저장된 플리를 찾는 중…";

    const coverQueries = [];

    musicApi("/db-book-playlist", params)
        .then(function(results) {

            // 해당 리스트의 최신 요청인지 확인
            if (request !== playlistRequests.get(list)) return;

            list.innerHTML = "";

            results.forEach(function(p, index) {

                const li = document.createElement("li");

                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "music-playlist-card";

                const cover = document.createElement("span");
                cover.className = "music-playlist-cover";

                const slot = Number(p.displayOrder) || index + 1;

                cover.style.setProperty(
                    "--cover-hue",
                    String((slot * 41 + 175) % 360)
                );

                cover.style.setProperty(
                    "--cover-angle",
                    (110 + slot * 17) + "deg"
                );

                cover.setAttribute("aria-hidden", "true");

                const trackQuery = p.firstArtist && p.firstTrackName
                    ? p.firstArtist + " " + p.firstTrackName
                    : "";

                cover.dataset.trackQuery = trackQuery;
                cover.dataset.fallbackCover = p.coverUrl || "";

                const cached = readBookPlaylistThumbnails().find(
                    entry => entry.query === trackQuery
                );

                setBookCardCover(
                    cover,
                    [cached?.url, p.coverUrl]
                );

                const title = document.createElement("div");
                title.className = "music-playlist-title";
                title.textContent = getBookPlaylistTitle(p, index);

                const genre = document.createElement("div");
                genre.className = "music-playlist-genre";

                genre.textContent =
                    document.getElementById("genreSelect")
                        .selectedOptions[0].textContent;

                coverQueries.push(trackQuery);

                btn.appendChild(cover);
                btn.appendChild(title);
                btn.appendChild(genre);

                btn.addEventListener("click", function() {
                    openBookPlaylistDetail(p, btn);
                });

                li.appendChild(btn);
                list.appendChild(li);
            });

            msg.textContent = results.length
                ? "플리를 선택해 주세요."
                : "이 감정과 장르 조합으로 저장된 플리가 없어요.";
            loadMissingBookPlaylistCovers(
                coverQueries,
                list,
                request
            );
        })
        .catch(function(error) {

            if (request !== playlistRequests.get(list)) return;


            msg.textContent = error.message;

            console.log("플리 검색 오류:", error);
        });
}


// 플레이리스트 상세 화면 열기
function openBookPlaylistDetail(playlist, button) {
    const listView =
        document.getElementById("book-playlist-list-view");
    const chapterContainer =
        document.getElementById("chapterPlaylistContainer");
    const detail =
        document.getElementById("book-playlist-detail");
    const selected =
        document.getElementById("book-selected-playlist");

    closeBookPlaylistDetail();

    listView.hidden = true;
    if (chapterContainer) chapterContainer.style.display = "none";
    detail.hidden = false;

    // 선택한 플레이리스트 카드 표시
    const card = button.cloneNode(true);
    card.disabled = true;
    card.querySelector(".music-playlist-cover")?.remove();
    selected.replaceChildren(card);

    // 수록곡 불러오기
    loadTracks(playlist);
}


// 플레이리스트 상세 화면 닫기
function closeBookPlaylistDetail() {
    currentBookTracks = [];
    ++trackRequest;
    ++playbackRequest;
    activeBookPlayback = undefined;
    youtubePlayerReady?.then((youtube) => {
        if (!activeBookPlayback) youtube.pauseVideo();
    });

    const detail =
        document.getElementById("book-playlist-detail");
    const selected =
        document.getElementById("book-selected-playlist");
    const trackList =
        document.getElementById("trackList");
    const trackMsg =
        document.getElementById("trackMsg");
    const player =
        document.getElementById("book-music-player");
    const status =
        document.getElementById("book-player-status");

    if (player) player.hidden = true;
    setBookPlaylistCover();

    if (selected) selected.replaceChildren();
    if (trackList) trackList.replaceChildren();
    if (trackMsg) trackMsg.textContent = "";
    if (status) status.textContent = "";

    if (detail) detail.hidden = true;
}


// 수록곡 불러오기
function loadTracks(playlist) {
    const msg = document.getElementById("trackMsg");
    const list = document.getElementById("trackList");

    const request = ++trackRequest;

    list.replaceChildren();
    msg.textContent = playlist.title + " 곡을 불러오는 중…";

    musicApi(
        "/db-playlist-tracks",
        new URLSearchParams({
            playlistId: playlist.playlistId
        })
    )
        .then(function(rows) {
            if (request !== trackRequest) return;

            const songs = rows.map(function(row) {
                return {
                    ...row,
                    artist: {
                        name: row.artistName
                    }
                };
            });
            currentBookTracks = songs;

            if (songs.length) {
                searchBookVideo(songs[0]).then(({ thumbnail }) => {
                    if (request === trackRequest && thumbnail) setBookPlaylistCover(thumbnail);
                }).catch(() => {
                    // 영상 검색이 실패해도 기존 플리 커버를 유지합니다.
                });
            }

            songs.forEach(function(song, index) {
                const li = document.createElement("li");
                const btn = document.createElement("button");

                btn.type = "button";
                btn.className = "book-track-play-btn";

                // 곡 썸네일
                if (song.imageUrl) {
                    const img = document.createElement("img");
                    img.src = song.imageUrl;
                    img.alt = "";
                    btn.appendChild(img);
                }

                const text = document.createElement("span");
                text.textContent =
                    song.name + " — " + song.artist.name;

                btn.appendChild(text);

                btn.addEventListener("click", function() {
                    playBookTrack(songs, index);
                });

                // 개별 1곡 추가 버튼
                const addBtn = document.createElement("button");
                addBtn.type = "button";
                addBtn.className = "book-track-add-btn";
                addBtn.textContent = "+";
                addBtn.setAttribute("aria-label", song.name + " 내 플레이리스트에 추가");

                addBtn.addEventListener("click", function() {
                    addBookTracksToMyPlayList([song.trackKey], addBtn, false);
                });

                li.append(btn, addBtn);
                list.appendChild(li);
            });

            msg.textContent = songs.length
                ? playlist.title + " · " + songs.length + "곡"
                : "이 플리에 저장된 곡이 없어요.";
        })
        .catch(function(error) {
            if (request !== trackRequest) return;

            msg.textContent = error.message;
            console.log("곡 목록 조회 오류:", error);
        });
}

        // 내 플리에 1곡 또는 전체 추가하기
async function addBookTracksToMyPlayList(rawKeys, triggerBtn, isAll){
    const select = document.getElementById("book-my-playlist-select");
    const msg = document.getElementById("trackMsg");
    const destinationPlaylistId = Number(select ? select.value : "");
    const trackKeys = (rawKeys || []).filter(Boolean);

    if(!Number.isSafeInteger(destinationPlaylistId) || destinationPlaylistId < 1 ||
    trackKeys.length === 0) {
        msg.textContent = "저장할 내 플레이리스트나 수록곡을 확인해주세요."
        return;
    }

    const base = document.getElementById("searchForm").action.replace("/book-search", "");
    const payload = isAll
    ?{playlistId: destinationPlaylistId, trackKeys : trackKeys}
    :{playlistId: destinationPlaylistId, trackKey : trackKeys[0]};

    triggerBtn.disabled = true;

    try{
        const response = await fetch(base + "/plMApi-c", {
            method: "POST",
            headers: {"Content-Type": "application/json; charset=UTF-8"},
            body: JSON.stringify(payload)
        });

        if (response.status === 401){
            alert("로그인이 필요합니다.");
            location.href = base + "/login";
            return;
        }
        if(!response.ok){
            throw new Error("플레이리스트 추가 실패 (HTTP " + response.status + ")");
        }

        if(isAll) {
            msg.textContent = "수록곡 전체(" + trackKeys.length + "곡)를 내 플레이 리스트에 추가했어요.";
        }else{
            triggerBtn.textContent = "✓";
            msg.textContent = "선택한 곡을 내 플레이 리스트에 추가했어요.";
        }
    }catch (error) {
        msg.textContent = error.message;
        triggerBtn.disabled = false;
    }finally {
        if (isAll) triggerBtn.disabled = false;
    }
}

// 전체 담기 버튼 이벤트 연결
document.getElementById("book-add-all-tracks")?.addEventListener("click", function(){
    const trackKeys = currentBookTracks.map((song) => song.trackKey);
    addBookTracksToMyPlayList(trackKeys, this, true);
});





// ========================================
// YOUTUBE PLAYER
// ========================================

let playbackRequest = 0;
let youtubeApiReady;
let youtubePlayerReady;
let activeBookPlayback;

const bookVideoSearches = new Map();


// 유튜브 API 불러오기
function getBookYouTubeApi() {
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


// 곡에 맞는 유튜브 영상 검색
function setBookPlaylistCover(url) {
    const cover = document.getElementById("book-playlist-cover");
    cover.hidden = !url;
    if (url) cover.src = url;
    else cover.removeAttribute("src");
}

function searchBookVideo(song) {
    const query = song.artist.name + " " + song.name;

    if (!bookVideoSearches.has(query)) {
        const search = musicApi(
            "/video",
            new URLSearchParams({ q: query })
        )
            .then(function(data) {
                const video = data.items && data.items[0];
                const videoId = video && video.id && video.id.videoId;

                if (!videoId) {
                    throw new Error("재생 가능한 영상을 찾지 못했어요.");
                }

                const images = video.snippet?.thumbnails;
                return { videoId, thumbnail: images?.high?.url || images?.medium?.url || images?.default?.url };
            })
            .catch(function(error) {
                bookVideoSearches.delete(query);
                throw error;
            });

        bookVideoSearches.set(query, search);
    }

    return bookVideoSearches.get(query);
}


// 유튜브 플레이어 준비
function getBookPlaybackPlayer(videoId) {
    const player =
        document.getElementById("book-music-player");

    if (!youtubePlayerReady) {
        const params = new URLSearchParams({
            enablejsapi: "1",
            origin: location.origin
        });

        player.allow = "autoplay; encrypted-media";
        player.src =
            "https://www.youtube.com/embed/" +
            encodeURIComponent(videoId) + "?" + params;

        player.hidden = false;

        youtubePlayerReady = new Promise(function(resolve) {
            new window.YT.Player(player, {
                events: {
                    onReady: function(event) {
                        resolve(event.target);
                    },

                    onStateChange: function(event) {
                        if (
                            event.data !== window.YT.PlayerState.ENDED ||
                            !activeBookPlayback
                        ) {
                            return;
                        }

                        const current = activeBookPlayback;

                        playBookTrack(
                            current.songs,
                            current.index + 1
                        );
                    },

                    onAutoplayBlocked: function() {
                        const status =
                            document.getElementById("book-player-status");

                        if (status) {
                            status.textContent =
                                "플레이어에서 재생 버튼을 눌러 주세요.";
                        }
                    }
                }
            });
        });
    }

    return youtubePlayerReady;
}


// 곡 재생
async function playBookTrack(songs, index) {
    const request = ++playbackRequest;
    activeBookPlayback = undefined;

    const status =
        document.getElementById("book-player-status");

    const player =
        document.getElementById("book-music-player");

    if (index >= songs.length) {
        status.textContent = "플레이리스트 재생이 끝났어요.";
        return;
    }

    status.textContent = "재생할 영상을 찾는 중…";

    try {
        const song = songs[index];

        const [, { videoId }] = await Promise.all([
            getBookYouTubeApi(),
            searchBookVideo(song)
        ]);

        if (request !== playbackRequest) return;

        player.hidden = false;

        const youtube =
            await getBookPlaybackPlayer(videoId);

        if (request !== playbackRequest) return;

        activeBookPlayback = {
            songs: songs,
            index: index
        };

        youtube.loadVideoById(videoId);

        status.textContent =
            song.name + " — " + song.artist.name;

    } catch (error) {
        if (request === playbackRequest) {
            status.textContent =
                "재생을 시작하지 못했어요. " + error.message;
        }
    }
}











// 장르를 변경하면 같은 감정으로 플리 다시 검색
const genreSelect = document.getElementById("genreSelect");

/*if (genreSelect) {
    genreSelect.addEventListener("change", loadPlaylist);
}
*/
genreSelect.addEventListener("change", function() {

    if (mode.value === "chapter") {

        closeBookPlaylistDetail();
        const chapterContainer = document.getElementById("chapterPlaylistContainer");
        if (chapterContainer) chapterContainer.style.display = "block";

        document.querySelectorAll(".chapter-playlist-section")
            .forEach((section, index) => {

                const chapter = chapterData[index];

                const list = section.querySelector(".chapter-playlist-list");
                const msg = section.querySelector(".chapter-playlist-msg");

                loadPlaylist({
                    moods: chapter.moods,
                    targetList: list,
                    targetMsg: msg
                });

            });

    } else {
        loadPlaylist();
    }

});

// 초기화 버튼 클릭 시 실행
function resetSearch() {

    // 입력한 내용 모두 초기화
    document.getElementById("searchForm").reset();

    // 검색 결과 + 감정 분석 결과 삭제
    document.getElementById("searchResult").innerHTML = "";
    document.getElementById("moodResult").innerHTML = "";

    // 분석 중 안내 문구 숨기기
    document.getElementById("moodLoading").style.display = "none";

    // 감정 분석 영역 숨기기
    document.querySelector(".mood-section").style.display = "none";

    // 감정 코드 초기화
    currentMoods = [];
    currentRecommendations = [];

    // 플리 결과 초기화
    closeBookPlaylistDetail();
    document.getElementById("playlistBox").style.display = "none";
    const resultsSection = document.getElementById("bookPlaylistResults");
    if (resultsSection) resultsSection.style.display = "none";

    const chapterContainer = document.getElementById("chapterPlaylistContainer");
    if (chapterContainer) {
        chapterContainer.innerHTML = "";
        chapterContainer.style.display = "none";
    }

    document.getElementById("playlistMsg").textContent = "";
    document.getElementById("playlistList").innerHTML = "";
    document.getElementById("trackMsg").textContent = "";
    document.getElementById("trackList").innerHTML = "";

    // 추천 방식 버튼 선택 상태 초기화
    const buttons = document.querySelectorAll(".mode-btn");

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    // 전체 플리 버튼을 다시 선택
    buttons[0].classList.add("active");

    // YOUR BOOK JOURNEY 초기 문구로 변경
    updateJourney();
}

document.getElementById("book-back-to-playlists")
    .addEventListener("click", function() {
        closeBookPlaylistDetail();
        if (document.getElementById("mode").value === "chapter") {
            const chapterContainer = document.getElementById("chapterPlaylistContainer");
            if (chapterContainer) chapterContainer.style.display = "block";
        } else {
            document.getElementById("book-playlist-list-view").hidden = false;
        }
    });