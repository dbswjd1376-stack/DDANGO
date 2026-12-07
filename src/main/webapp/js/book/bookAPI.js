
const bookTitle = document.querySelector("#bookTitle");
const searchResult = document.querySelector(".book-search-result");
const bookPreview = document.querySelector(".book-preview");
const bookList = document.querySelector(".book-list");

// 검색 요청 순서 관리
let bookSearchRequest = 0;


// 검색창에 포커스가 오면 검색 결과 표시
bookTitle.addEventListener("focus", () => {
    searchResult.style.display = "flex";
});


// 검색창에서 벗어나면 검색 결과 숨기기
bookTitle.addEventListener("blur", () => {
    searchResult.style.display = "none";
});


// 책 제목 입력 시 검색
bookTitle.addEventListener("input", () => {

    const title = bookTitle.value.trim();

    // 이전 검색 요청 무효화
    const request = ++bookSearchRequest;

    // 기존 선택 도서 초기화
    window.selectedKakaoBook = null;

    // 검색어가 없으면 결과 모두 삭제
    if (title === "") {
        bookList.innerHTML = "";
        bookPreview.innerHTML = "";
        return;
    }

    // 검색 중 표시
    searchResult.style.display = "flex";

    fetch(`/api/book?title=${encodeURIComponent(title)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("도서 검색에 실패했습니다.");
            }
            return response.json();
        })
        .then(data => {

            // 최신 검색 요청이 아니면 무시
            if (request !== bookSearchRequest) return;

            console.log("도서 검색 결과:", data.documents);

            render(data.documents || []);
        })
        .catch(error => {

            if (request !== bookSearchRequest) return;

            console.error("도서 검색 오류:", error);

            bookList.innerHTML = "";
            bookPreview.innerHTML = "";
        });
});


// 검색 결과 출력
function render(data) {

    let content = "";

    data.forEach((book, index) => {

        content += `
            <div class="book-wrap" data-index="${index}">
                <div>
                    <a href="${book.url}">
                        <img alt="" src="${book.thumbnail}">
                    </a>
                </div>
                <div>
                    <div>${book.title}</div>
                    <div>${book.authors} | ${book.publisher}</div>
                </div>
            </div>
        `;
    });

    bookList.innerHTML = content;

    // 검색 결과가 없으면 미리보기 초기화
    if (data.length === 0) {
        bookPreview.innerHTML = "";
        return;
    }

    // 첫 번째 책은 미리보기로만 표시
    // 실제 선택 정보에는 저장하지 않음
    renderPreview(data[0]);


    // 검색 결과별 이벤트 연결
    document.querySelectorAll(".book-list .book-wrap").forEach(element => {

        const index = Number(element.dataset.index);
        const book = data[index];

        // 마우스를 올리면 미리보기만 변경
        element.addEventListener("mouseover", () => {
            renderPreview(book);
        });

        const image = element.querySelector("img");

        if (image) {

            // 이미지 클릭 시 입력창 포커스가 사라지는 것 방지
            image.addEventListener("mousedown", event => {
                event.preventDefault();
            });

            // 이미지 클릭 시 실제 책 선택
            image.addEventListener("click", event => {

                event.preventDefault();

                // 선택한 책 정보 저장
                window.selectedKakaoBook = {
                    title: book.title,
                    description: book.contents || ""
                };

                // 제목 입력창에 선택한 책 제목 입력
                bookTitle.value = book.title;

                // YOUR BOOK JOURNEY 갱신
                if (typeof updateJourney === "function") {
                    updateJourney();
                }

                // 선택한 책 미리보기
                renderPreview(book);

                console.log("선택한 도서:", window.selectedKakaoBook);
            });
        }
    });
}


// 미리보기 출력
function renderPreview(book) {

    // 이 함수에서는 책 선택 정보를 변경하지 않음
    // 제목 입력창도 변경하지 않음

    const previewContent = `
        <div class="book-wrap">
            <div>
                <a href="${book.url}" target="_blank">
                    <img alt="" src="${book.thumbnail}">
                </a>
            </div>
            <div>
                <div>${book.title}</div>
                <div>${book.authors} | ${book.publisher}</div>
            </div>
            <hr>
        </div>
        <div>
            <textarea disabled>${book.contents || ""}</textarea>
        </div>
    `;

    bookPreview.innerHTML = previewContent;
}
