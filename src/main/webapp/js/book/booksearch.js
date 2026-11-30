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


// 검색 버튼 클릭 시 AJAX 실행 (기존 검색 + 감정 분석을 동시에)
document.getElementById("searchForm").addEventListener("submit", function(event) {

    // 기본 페이지 이동 막기
    event.preventDefault();

    const form = this;
    const params = new URLSearchParams(new FormData(form));

    // 1) 기존 검색: 그대로 #searchResult에 출력
    fetch(form.action + "?" + params.toString())
        .then(function(response) { return response.text(); })
        .then(function(result) {
            document.getElementById("searchResult").innerHTML = result;
        })
        .catch(function(error) {
            console.log("검색 오류 : ", error);
        });

    // 2) 감정 분석: 별도 칸 #moodResult에 출력 (느려도 위 검색을 막지 않음)
    loadMood(document.getElementById("bookTitle").value.trim());
});


// 감정 분석 요청 (/ai/mood)
function loadMood(title) {

    const box = document.getElementById("moodResult");
    if (!title) {
        box.innerHTML = "";
        return;
    }

    box.textContent = "책의 분위기를 분석하고 있어요... (최대 30초 정도 걸려요)";

    // 주소를 form.action(/book-search) 기준으로 만들어 contextPath 문제를 피함
    const base = document.getElementById("searchForm").action.replace("/book-search", "");

    fetch(base + "/ai/mood?title=" + encodeURIComponent(title))
        .then(function(res) {
            return res.json().then(function(data) {
                return { ok: res.ok, data: data };
            });
        })
        .then(function(r) {
            if (!r.ok) { box.textContent = r.data.error; return; }
            if (r.data.length === 0) {
                box.textContent = "어울리는 감정을 찾지 못했어요.";
                return;
            }
            box.innerHTML = "";
            r.data.forEach(function(m) {
                const span = document.createElement("span");
                span.className = "mood-tag";
                span.textContent = m.kor + " (" + m.eng + ")";
                box.appendChild(span);
            });
        })
        .catch(function() {
            box.textContent = "감정 분석에 실패했어요.";
        });
}


// 초기화 버튼 클릭 시 실행
function resetSearch() {

    // 입력한 내용 모두 초기화
    document.getElementById("searchForm").reset();

    // 검색 결과 + 감정 분석 결과 삭제
    document.getElementById("searchResult").innerHTML = "";
    document.getElementById("moodResult").innerHTML = "";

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