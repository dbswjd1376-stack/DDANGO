// 필요한 HTML 요소 가져오기
const fileInput = document.querySelector("#pl_img");
const preview = document.querySelector("#playlistPreview");
const defaultRecord = document.querySelector("#defaultRecord");

let previewUrl = null;


// 사진을 선택했을 때 실행
fileInput.addEventListener("change", function() {

    // 선택한 사진 가져오기
    const file = fileInput.files[0];

    // 이전 미리보기 주소 정리
    if (previewUrl !== null) {
        URL.revokeObjectURL(previewUrl);
        previewUrl = null;
    }

    // 선택한 사진이 있는 경우
    if (file) {

        // 사진을 미리 볼 수 있는 임시 주소 생성
        previewUrl = URL.createObjectURL(file);

        // 이미지에 사진 적용
        preview.src = previewUrl;

        // 선택한 사진 표시
        preview.hidden = false;

        // 기존 LP 레코드 숨기기
        defaultRecord.hidden = true;

    } else {

        // 선택한 사진이 없는 경우
        preview.removeAttribute("src");

        // 미리보기 숨기기
        preview.hidden = true;

        // 기존 LP 레코드 다시 표시
        defaultRecord.hidden = false;

    }

});