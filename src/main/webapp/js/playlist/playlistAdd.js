// 필요한 HTML 요소 가져오기
const fileInput = document.querySelector("#pl_img");
const preview = document.querySelector("#playlistPreview");
const defaultRecord = document.querySelector("#defaultRecord");

if (fileInput && preview) {
    const initialSrc = preview.getAttribute("src") || "";
    let previewUrl = null;

    // 사진을 선택했을 때 실행
    fileInput.addEventListener("change", function() {
        const file = fileInput.files[0];

        // 이전 미리보기 주소 정리
        if (previewUrl !== null) {
            URL.revokeObjectURL(previewUrl);
            previewUrl = null;
        }

        if (file) {
            // 새 사진을 미리 볼 수 있는 임시 주소 생성
            previewUrl = URL.createObjectURL(file);
            preview.src = previewUrl;
            preview.hidden = false;
            if (defaultRecord) defaultRecord.hidden = true;
        } else if (initialSrc) {
            // 수정 페이지에서 선택 취소 시 기존 대표 이미지 복원
            preview.src = initialSrc;
            preview.hidden = false;
            if (defaultRecord) defaultRecord.hidden = true;
        } else {
            // 등록 페이지 등에서 선택 취소 시 기본 LP 레코드 표시
            preview.removeAttribute("src");
            preview.hidden = true;
            if (defaultRecord) defaultRecord.hidden = false;
        }
    });
}
