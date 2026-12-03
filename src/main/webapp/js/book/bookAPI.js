const bookSearch = document.querySelector("#book-search");
const bookTitle = document.querySelector("#bookTitle");

bookSearch.addEventListener("click", (e) => {
	const title = bookTitle.value;
	console.log(title)
	if (title != "" && title != null) {

		fetch(`/api/book?title=${title}`).then(res => res.json()).then(data => {
			console.log(data);
		})
	}
})