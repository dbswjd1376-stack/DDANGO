
// 마지막으로 분석된 감정 코드 저장
let currentMoods = [];


// 처음 접속했을 때 감정 분석 영역 숨기기
document.querySelector(".mood-section").style.display = "none";


// 처음 접속했을 때 분석 중 안내 문구 숨기기
document.getElementById("moodLoading").style.display = "none";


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
document.getElementById("searchForm").addEventListener("submit", function(event) {

    // 기본 페이지 이동 막기
    event.preventDefault();

    const form = this;
    const params = new URLSearchParams(new FormData(form));

    const title = document.getElementById("bookTitle").value.trim();

    // 이전 감정 및 플리 결과 초기화
    currentMoods = [];

    document.getElementById("moodResult").innerHTML = "";

    // 새로운 분석 전 감정 영역 숨기기
    document.querySelector(".mood-section").style.display = "none";

    // 분석 중 안내 문구 초기화
    document.getElementById("moodLoading").style.display = "none";

    // 이전 플리 결과 숨기기
    document.getElementById("playlistBox").style.display = "none";
    document.getElementById("playlistMsg").textContent = "";
    document.getElementById("playlistList").innerHTML = "";
    document.getElementById("trackMsg").textContent = "";
    document.getElementById("trackList").innerHTML = "";

    // 1) 기존 도서 검색
    fetch(form.action + "?" + params.toString())
        .then(function(response) {
            return response.text();
        })
        .then(function(result) {
            document.getElementById("searchResult").innerHTML = result;
        })
        .catch(function(error) {
            console.log("검색 오류 : ", error);
        });

    // 2) 감정 분석
    loadMood(title);
});


// 감정 분석 요청 (/ai/mood)
function loadMood(title) {

    const box = document.getElementById("moodResult");
    const playlistBox = document.getElementById("playlistBox");
    const moodSection = document.querySelector(".mood-section");
    const loading = document.getElementById("moodLoading");

    // 이전 감정 초기화
    currentMoods = [];

    if (!title) {
        box.innerHTML = "";
        loading.style.display = "none";
        moodSection.style.display = "none";
        playlistBox.style.display = "none";
        return;
    }

    // 분석 중에는 03, 04 영역 숨기기
    moodSection.style.display = "none";
    playlistBox.style.display = "none";

    // 분석 중 안내 문구는 검색 버튼 아래에 표시
    loading.textContent =
        "책의 분위기를 분석하고 있어요... (최대 30초 정도 걸려요)";
    loading.style.display = "block";

    // 주소를 form.action 기준으로 만들어 contextPath 문제를 피함
    const base = document.getElementById("searchForm").action
        .replace("/book-search", "");

    fetch(base + "/ai/mood?title=" + encodeURIComponent(title))
        .then(function(res) {

            // 기존 API 응답 처리 방식 유지
            return res.json().then(function(data) {
                return {
                    ok: res.ok,
                    data: data
                };
            });
        })
        .then(function(r) {

            // 분석이 끝났으므로 로딩 문구 숨기기
            loading.style.display = "none";

            if (!r.ok) {

                // 오류 내용은 크림색 결과 영역에 표시
                moodSection.style.display = "block";
                box.textContent = r.data.error || "감정 분석에 실패했어요.";

                playlistBox.style.display = "none";
                return;
            }

            if (!Array.isArray(r.data) || r.data.length === 0) {

                moodSection.style.display = "block";
                box.textContent = "어울리는 감정을 찾지 못했어요.";

                playlistBox.style.display = "none";
                return;
            }

            // 기존 감정 태그 출력
            box.innerHTML = "";

            r.data.forEach(function(m) {

                const span = document.createElement("span");

                span.className = "mood-tag";
                span.textContent = m.kor + " (" + m.eng + ")";

                box.appendChild(span);
            });

            // AI가 분석한 eng 코드 저장
            currentMoods = r.data.map(function(m) {
                return m.eng;
            });

            // 감정 분석 성공 후 03 MOOD 표시
            moodSection.style.display = "block";

            // 분석된 감정으로 플리 검색
            loadPlaylist();

        })
        .catch(function(error) {

            // 분석 실패 시 로딩 문구 숨기기
            loading.style.display = "none";

            // 오류 메시지는 감정 결과 영역에 표시
            moodSection.style.display = "block";
            box.textContent = "감정 분석에 실패했어요.";

            currentMoods = [];
            playlistBox.style.display = "none";

            console.log("감정 분석 오류 : ", error);
        });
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


// 플리 검색
function loadPlaylist() {

    const box = document.getElementById("playlistBox");
    const msg = document.getElementById("playlistMsg");
    const list = document.getElementById("playlistList");

    const trackMsg = document.getElementById("trackMsg");
    const trackList = document.getElementById("trackList");

    // 기존 플리 및 곡 목록 초기화
    list.innerHTML = "";
    trackList.innerHTML = "";
    trackMsg.textContent = "";

    // 감정이 없으면 플리 영역 숨기기
    if (currentMoods.length === 0) {

        msg.textContent = "";
        box.style.display = "none";

        return;
    }

    // 감정 분석 성공 후 장르 영역 표시
    box.style.display = "block";
    msg.textContent = "저장된 플리를 찾는 중…";

    // 장르 전달
    const params = new URLSearchParams({
        genre: document.getElementById("genreSelect").value
    });

    // 감정 코드 여러 개 전달
    // 예: mood=loneliness&mood=emptiness
    currentMoods.forEach(function(code) {
        params.append("mood", code);
    });

    musicApi("/db-playlists", params)
        .then(function(results) {

            results.forEach(function(p) {

                const li = document.createElement("li");
                const btn = document.createElement("button");

                btn.type = "button";
                btn.textContent = p.title;

                // 플리 버튼을 클릭하면 곡 목록 불러오기
                btn.addEventListener("click", function() {
                    loadTracks(p);
                });

                li.appendChild(btn);
                list.appendChild(li);
            });

            msg.textContent = results.length
                ? "플리를 선택해 주세요."
                : "이 감정과 장르 조합으로 저장된 플리가 없어요.";
        })
        .catch(function(error) {

            msg.textContent = error.message;

            console.log("플리 검색 오류 : ", error);
        });
}


// 선택한 플리의 곡 목록 불러오기
function loadTracks(playlist) {

    const msg = document.getElementById("trackMsg");
    const list = document.getElementById("trackList");

    list.innerHTML = "";

    msg.textContent = playlist.title + " 곡을 불러오는 중…";

    musicApi(
        "/db-playlist-tracks",
        new URLSearchParams({
            playlistId: playlist.playlistId
        })
    )
        .then(function(rows) {

            rows.forEach(function(row) {

                const li = document.createElement("li");

                li.textContent = row.name + " — " + row.artistName;

                list.appendChild(li);
            });

            msg.textContent = rows.length
                ? playlist.title + " · " + rows.length + "곡"
                : "이 플리에 저장된 곡이 없어요.";
        })
        .catch(function(error) {

            msg.textContent = error.message;

            console.log("곡 목록 조회 오류 : ", error);
        });
}


// 장르를 변경하면 같은 감정으로 플리 다시 검색
const genreSelect = document.getElementById("genreSelect");

if (genreSelect) {
    genreSelect.addEventListener("change", loadPlaylist);
}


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

    // 플리 결과 초기화
    document.getElementById("playlistBox").style.display = "none";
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
