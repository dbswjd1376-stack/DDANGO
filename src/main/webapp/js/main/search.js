const searchEl = document.querySelector("#search");
const mainSearchResult = document.querySelector("#search-result");


// 1. 검색창 클릭 시 검색 결과 표시

searchEl.addEventListener("focus", () => {

	if (mainSearchResult.innerHTML.trim() !== "") {

		mainSearchResult.style.display = "block";

	}

});


// 2. 검색창 외부 클릭 시 검색 결과 숨기기

document.addEventListener("click", (e) => {

	if (!e.target.closest(".header-search")) {

		mainSearchResult.style.display = "none";

	}

});


// 3. ESC 키를 누르면 검색 결과 닫기

searchEl.addEventListener("keydown", (e) => {

	if (e.key === "Escape") {

		mainSearchResult.style.display = "none";

	}

});


// 4. 노래 제목 검색

let searchRequestId = 0;

searchEl.addEventListener("input", (e) => {

	const title = e.target.value.trim();

	const requestId = ++searchRequestId;

	mainSearchResult.innerHTML = "";
	mainSearchResult.style.display = "none";


	// 두 글자 이상 입력했을 경우 검색
	if (title.length > 0) {

		fetch(contextPath + "/api/search?title=" + encodeURIComponent(title))

			.then(res => {

				if (!res.ok) {
					throw new Error("검색 요청 실패");
				}

				return res.json();

			})

			.then(data => {

				// 이전 검색 결과가 뒤늦게 도착하는 경우 방지
				if (requestId !== searchRequestId) return;

				renderSearchedMusic(data);

				if (document.activeElement === searchEl) {

					mainSearchResult.style.display = "block";

				}

			})

			.catch(error => {

				console.log(error);

				if (requestId !== searchRequestId) return;

				mainSearchResult.textContent = "검색 중 오류가 발생했습니다.";

				if (document.activeElement === searchEl) {

					mainSearchResult.style.display = "block";

				}

			});

	}

});


// 5. 검색 결과 출력

function renderSearchedMusic(data) {

	mainSearchResult.innerHTML = "";


	// 검색 결과가 없는 경우
	if (!Array.isArray(data) || data.length === 0) {

		const empty = document.createElement("div");

		empty.className = "search-empty";

		empty.textContent = "검색 결과가 없습니다.";

		mainSearchResult.appendChild(empty);

		return;

	}


	// 검색 결과 상단
	const heading = document.createElement("div");

	heading.className = "search-result-heading";

	heading.innerHTML = `
        <span>SEARCH RESULTS</span>
        <span>${data.length} SONGS</span>
    `;

	mainSearchResult.appendChild(heading);


	// 노래 목록 출력
	data.forEach((m) => {

		const hasUrl = typeof m.lastfm_url === "string" && /^https?:\/\//i.test(m.lastfm_url);
		const item = document.createElement(hasUrl ? "a" : "div");
		item.className = "search-music-item";
		if (hasUrl) {
			item.href = m.lastfm_url;
			item.target = "_blank";
			item.rel = "noopener noreferrer";
			item.style.textDecoration = "none";
			item.style.color = "inherit";
		}


		// 앨범 이미지 (없으면 기본 음표 배지 표시)
		let image;
		if (m.image_url) {
			image = document.createElement("img");
			image.className = "search-album-img";
			image.src = m.image_url;
			image.alt = "앨범 커버";
		} else {
			image = document.createElement("span");
			image.className = "search-album-img search-album-fallback";
			image.textContent = "♪";
			image.setAttribute("aria-hidden", "true");
		}


		// 노래 정보
		const info = document.createElement("div");

		info.className = "search-music-info";


		// 노래 제목
		const track = document.createElement("strong");

		track.className = "search-track-name";

		track.textContent = m.track_name;


		// 아티스트 이름
		const artist = document.createElement("span");

		artist.className = "search-artist-name";

		artist.textContent = m.artist_name;


		// 음표 아이콘
		const icon = document.createElement("span");

		icon.className = "search-music-icon";

		icon.textContent = "♫";


		// HTML 요소 연결
		info.appendChild(track);

		info.appendChild(artist);

		item.appendChild(image);

		item.appendChild(info);

		item.appendChild(icon);

		mainSearchResult.appendChild(item);

	});

}