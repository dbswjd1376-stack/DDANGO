const bookTitle = document.querySelector("#bookTitle");
const searchResult = document.querySelector(".book-search-result");
const bookWrap = document.querySelector(".book-wrap");
const bookPreview = document.querySelector(".book-preview");

bookTitle.addEventListener("focus", (e) => {
	searchResult.style.display = 'flex';	
})
bookTitle.addEventListener("blur", (e) => {
	searchResult.style.display = 'none';	
	
})


bookTitle.addEventListener("input", (e) => {
	const title = bookTitle.value;
	console.log(title)
	if (title != "" && title != null) {

		fetch(`/api/book?title=${title}`).then(res => res.json()).then(data => {
			console.log(data.documents);
			render(data.documents)
		})
	}
})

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

    document.querySelector(".book-list").innerHTML = content;

    // 첫 번째 책을 기본 preview로 출력
    if (data.length > 0) {
        renderPreview(data[0]);
    }

    // 마우스 오버 이벤트
    document.querySelectorAll(".book-wrap").forEach((element) => {
        element.addEventListener("mouseover", () => {

            const index = element.dataset.index;

            // 클릭한 책의 정보 저장 및 미리보기 출력
            renderPreview(data[index]);
        });

        // 책 클릭 시 제목 입력창에 자동 입력
        element.addEventListener("click", (event) => {

            // 책 링크로 페이지 이동하는 것 바잊
            event.preventDefault();

            const index = element.dataset.index;
            const selectedBook = data[index];

            // 선택한 책 정보 저장
            window.selectedKakaoBook={
                title: selectedBook.title,
                description: selectedBook.description,
            };

            // 제목 입력창에 자동 입력
            bookTitle.value = selectedBook.title;

            //Your Book Journey 갱신
            if(typeof updateJourney === "function") {
                updateJourney();
            }

            // 선택한 책 미리보기 출력
            renderPreview(selectedBook);

            console.log("선택한 도서:", window.selectedKakaoBook);
        });
    });
}


// Preview 출력 함수
function renderPreview(book) {

    //선택한 책의 제목과 소개글 저장
    window.selectedKakaoBook = {
        title: book.title,
        description: book.contents || ""
    }; // 왼쪽 값이 비어 있으면(falsy) 오른쪽 값("")을 사용

    // 도서 제목 입력창에 선택한 책 제목 자동 입력
    bookTitle.value = book.title;

    //Your Book Journey 갱신
    if(typeof updateJourney === "function") {
        updateJourney();
    }





    let previewContent = `
        <div class="book-wrap">
            <div>
                <a href="${book.url}">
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

    document.querySelector(".book-preview").innerHTML = previewContent;
    // book-preview인 요소를 찾아 그 안쪽의 HTML  내용을 previewContent에 담긴 html로 통째로 교체
}






