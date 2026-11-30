// 공지사항 페이지 가져오기
const noticePage = document.querySelector(".notice-page");

// 언어 선택 버튼 가져오기
const langButtons = noticePage.querySelectorAll(".notice-lang-button");

// 번역할 요소 가져오기
const translateElements = noticePage.querySelectorAll(".notice-translate");


// 언어 선택 버튼 클릭 이벤트
langButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // 선택한 언어 가져오기
        const selectedLang = this.dataset.lang;


        // 기존 버튼 선택 상태 초기화
        langButtons.forEach(function(btn) {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });


        // 클릭한 버튼 활성화
        this.classList.add("active");

        this.setAttribute("aria-pressed", "true");


        // 모든 번역 요소의 텍스트 변경
        translateElements.forEach(function(element) {

            element.textContent = element.dataset[selectedLang];

        });


        // 공지사항 영역의 언어 정보 변경
        noticePage.lang = selectedLang === "zh" ? "zh-CN" : selectedLang;

    });

});