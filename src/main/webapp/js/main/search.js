const searchEl = document.querySelector("#search");
const searchResult = document.querySelector("#search-result");

searchEl.addEventListener("focus", () => {
	searchResult.style.display = "block";
})

searchEl.addEventListener("blur", () => {
	searchResult.style.display = "none";
	
})

searchEl.addEventListener("input", (e) => {
	const title = e.target.value;
	console.log(title);
	if (title != "" && title != null && title.length > 1) {
		fetch('api/search?title='+title, {
		}).then(res => res.json()).then(data => {
			console.log(data)
			renderSearchedMusic(data);
		})
	} else {
		searchResult.innerHTML = "";
	}

})

function renderSearchedMusic(data) {
	let content = "";
	data.forEach((m)=>{
		content += `<img src='${m.image_url}'> ${m.track_name} | ${m.artist_name} <hr>`
	})
	
	searchResult.innerHTML = content;
}