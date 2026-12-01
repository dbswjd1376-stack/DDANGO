function showEmotion(index) {

    // 모든 태그 비활성화
    document.querySelectorAll(".emotion-tag").forEach(tag => {
        tag.classList.remove("active");
    });

    // 클릭한 태그 활성화
    document.querySelectorAll(".emotion-tag")[index]
        .classList.add("active");


    // 모든 음악 콘텐츠 숨기기
    document.querySelectorAll(".music-content").forEach(content => {
        content.classList.remove("active");
    });

    // 선택한 감정의 음악만 표시
    document.getElementById("emotion-content-" + index)
        .classList.add("active");

}