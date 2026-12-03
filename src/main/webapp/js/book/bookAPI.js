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
            renderPreview(data[index]);
        });
    });
}


// Preview 출력 함수
function renderPreview(book) {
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
            <textarea disabled>${book.contents}</textarea>
        </div>
    `;

    document.querySelector(".book-preview").innerHTML = previewContent;
}






