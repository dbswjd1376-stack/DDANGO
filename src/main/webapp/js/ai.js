function showEmotion(index) {

    // AI 자작곡 영역
    const aiSection = document.querySelector(".ai-section");

    if (aiSection == null) return;


    // 감정 태그 및 음악 콘텐츠 가져오기
    const tags = aiSection.querySelectorAll(".emotion-tag");

    const contents = aiSection.querySelectorAll(".music-content");


    // 선택할 음악 콘텐츠 가져오기
    const selectedContent =
        aiSection.querySelector("#emotion-content-" + index);


    // 선택할 태그 또는 콘텐츠가 없으면 종료
    if (!tags[index] || !selectedContent) return;


    // 모든 감정 태그 비활성화
    tags.forEach(tag => {

        tag.classList.remove("active");

    });


    // 클릭한 감정 태그 활성화
    tags[index].classList.add("active");


    // 모든 음악 콘텐츠 숨기기
    contents.forEach(content => {

        content.classList.remove("active");

    });


    // 선택한 감정의 음악만 표시
    selectedContent.classList.add("active");

}