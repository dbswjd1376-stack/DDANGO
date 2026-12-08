<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt"%>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>

<section class="hero">
	<div>
		<span class="kicker">NOT THAT ONE. THIS ONE.</span>
		<h1>
			그거 말고,<br> <em>딴거.</em>
		</h1>
		<p class="hero-description">
			맨날 듣던 노래 말고, 새로운 취향.<br> 내 기분에 맞는 음악부터 책 속의 한 장면까지.<br> 오늘의
			딴거를 발견해 보세요.
		</p>

		<div class="hero-actions">
			<button type="button" class="primary"
					onclick="location.href='${pageContext.request.contextPath}/pl-c'">플리 구경하기 ↗</button>

			<button type="button"
					onclick="location.href='${pageContext.request.contextPath}/plAdd-c'">내 플리 만들기</button>
		</div>
	</div>

	<div class="record-art">
		<div class="record">
			<div class="record-center">딴거!</div>
		</div>
		<span class="record-sticker">NEW<br>MOOD!
		</span>
	</div>
</section>

<div class="marquee">
	<div class="marquee-track">
		<span>DDANGO ★ DIFFERENT MUSIC ★ NEW MOOD ★ NOT THAT ONE ★ </span> <span>DDANGO
			★ DIFFERENT MUSIC ★ NEW MOOD ★ NOT THAT ONE ★ </span>
	</div>
</div>

<!-- 개발자 플리 -->
<section class="music-section" id="playlists">
	<div class="section-top">
		<div>
			<span class="section-number">01 / EDITOR'S PICK</span>
			<h2>우리가 먼저 들어봤어.</h2>
			<p>개발자가 직접 고른, 오래 듣고 싶은 음악들.</p>
		</div>
		<button type="button" class="more" onclick="location.href='/pl-c?type=editor'">모두 보기 ↗</button>
	</div>

	<div class="playlist-grid">
		<c:forEach items="${editorPlayLists}" var="p">
			<article class="playlist" data-id="${p.p_id}"
				data-title="<c:out value='${p.p_name}' />"
				onclick="location.href='/pl-c?no=${p.p_id}'">
				<div class="cover cover-peach has-image">
					<c:if test="${not empty p.p_img}">
						<img class="cover-img" src="${p.p_img}" alt="<c:out value='${p.p_name}' />">
					</c:if>
					<span class="tag">EDITOR'S PICK</span> <span class="cover-bottom">NO.
						${p.p_id}</span>
					<button class="play-circle" aria-label="플리 보기">▶</button>
				</div>
				<h3>
					<c:out value="${p.p_name}" />
				</h3>
				<p class="playlist-desc">
					<c:out value="${p.p_desc}" />
				</p>
				<p class="playlist-meta">
					<fmt:formatDate value="${p.p_date}" pattern="yyyy.MM.dd" /> ·
					<span class="playlist-like-count">♥ ${p.like_count}</span>
				</p>
			</article>
		</c:forEach>
	</div>
</section>

<!-- 플리 만들기 -->
<section class="share-banner">
	<div>
		<span class="section-number">MAKE YOUR OWN MIX</span>
		<h2>네 취향도 들려줄래?</h2>
		<p>좋아하는 노래를 담고, 누군가의 새로운 딴거가 되어줘.</p>
	</div>
	<button type="button" onclick="location.href='${pageContext.request.contextPath}/plAdd-c'">내 플레이리스트 만들기 ↗</button>
</section>

<!-- 유저 플리 -->
<section class="music-section">
	<div class="section-top">
		<div>
			<span class="section-number">02 / FROM OUR PEOPLE</span>
			<h2>남의 취향도 꽤 괜찮아.</h2>
			<p>누군가의 하루가 담긴 플레이리스트.</p>
		</div>
		<button class="more"
			onclick="location.href='${pageContext.request.contextPath}/pl-c'">모두
			보기 ↗</button>
	</div>

	<div class="playlist-grid">
		<c:forEach items="${randomPlayLists}" var="p">
			<article class="playlist" data-id="${p.p_id}"
				data-title="<c:out value='${p.p_name}' />"
				onclick="location.href='/pl-c?no=${p.p_id}'">
				<div class="cover cover-red has-image">
					<c:if test="${not empty p.p_img}">
						<img class="cover-img" src="${p.p_img}" alt="<c:out value='${p.p_name}' />">
					</c:if>
					<span class="tag">USER MIX</span> <span class="cover-bottom">NO.
						${p.p_id}</span>
					<button class="play-circle" aria-label="플리 보기">▶</button>
				</div>
				<h3>
					<c:out value="${p.p_name}" />
				</h3>
				<p class="playlist-desc">
					<c:out value="${p.p_desc}" />
				</p>
				<p class="playlist-meta">
					@<c:out value="${not empty p.u_nickname ? p.u_nickname : '탈퇴회원'}" /> ·
					<fmt:formatDate value="${p.p_date}" pattern="yyyy.MM.dd" /> ·
					<span class="playlist-like-count">♥ ${p.like_count}</span>
				</p>
			</article>
		</c:forEach>
	</div>
</section>


	<!-- AI 자작곡 -->
	<section class="music-section ai-section">
	<div class="section-top">
		<div>
			<span class="section-number">03 / NEW SOUND LAB</span>
			<h2>세상에 없던 소리.</h2>
			<p>AI로 만든 새로운 자작곡 플레이리스트.</p>
		</div>
	</div>

	<!-- 감정 태그 영역 -->
	<div class="emotion-tags">

		<c:forEach items="${emotionList}" var="emotion" varStatus="status">

			<button type="button"
				class="emotion-tag ${status.first ? 'active' : ''}"
				onclick="showEmotion(${status.index})">

				${emotion.e_category}</button>

		</c:forEach>

	</div>


	<!-- 음악 콘텐츠 영역 -->
	<div class="emotion-content">

		<c:forEach items="${emotionList}" var="emotion" varStatus="status">

			<div class="music-content ${status.first ? 'active' : ''}"
				id="emotion-content-${status.index}">

				<c:forEach items="${emotion.musics}" var="music">

						<a class="ai"
						   href="${music.a_url}"
						   target="_blank"
						   rel="noopener noreferrer">
						<div class="ai-item">
							<div>
								<svg xmlns="http://www.w3.org/2000/svg" height="24px"
									viewBox="0 0 24 24" width="24px" fill="#1f1f1f">
									<path d="M0 0h24v24H0V0z" fill="none" />
									<path
										d="M12 3l.01 10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4.01 4S14 19.21 14 17V7h4V3h-6zm-1.99 16c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" /></svg>
							</div>
							<div class="ai-song-info">

								<strong>
									<c:out value="${music.a_title}"/>
								</strong>

								<span>DDANGO · AI ORIGINAL</span>

							</div>
							<div>
								<svg xmlns="http://www.w3.org/2000/svg" height="24px"
									viewBox="0 0 24 24" width="24px" fill="#1f1f1f">
									<path d="M0 0h24v24H0V0z" fill="none" />
									<path
										d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" /></svg>
							</div>
						</div>
					</a>

				</c:forEach>

			</div>

		</c:forEach>

	</div>


	<%-- <div class="playlist-grid">
		<c:forEach items="${emotionList}" var="emotion">
    
    [${emotion.e_category }]
    
    <c:forEach items="${emotion.musics }" var="music">
				<div class="ai-item">
					<a class="ai" target="_blank" href="${music.a_url}"> <span>
							${music.a_title}</span>
					</a>
				</div>

			</c:forEach>
		</c:forEach>
	</div> --%>

	<!-- <div class="playlist-grid">
		<article class="playlist featured" data-title="말 없는 위로">
			<div class="cover cover-dark">
				<span class="tag">AI ORIGINAL</span> <strong class="cover-word">괜찮지<br>않아도.
				</strong> <span class="cover-bottom">SOUND LAB / 01</span>
				<button class="play-circle" aria-label="플리 보기">▶</button>
			</div>
			<h3>말 없는 위로</h3>
			<p>AI 자작곡 · 7곡</p>
		</article>

		<article class="playlist" data-title="여름밤 옥상">
			<div class="cover cover-purple">
				<span class="tag">AI ORIGINAL</span> <strong class="cover-word">여름의<br>끝
				</strong> <span class="cover-bottom">SOUND LAB / 02</span>
				<button class="play-circle" aria-label="플리 보기">▶</button>
			</div>
			<h3>여름밤 옥상</h3>
			<p>AI 자작곡 · 10곡</p>
		</article>

		<article class="playlist" data-title="잔잔한 소설 한 챕터">
			<div class="cover cover-green">
				<span class="tag">AI ORIGINAL</span> <strong class="cover-word">다음<br>페이지
				</strong> <span class="cover-bottom">SOUND LAB / 03</span>
				<button class="play-circle" aria-label="플리 보기">▶</button>
			</div>
			<h3>잔잔한 소설 한 챕터</h3>
			<p>AI 자작곡 · 9곡</p>
		</article>
	</div> -->
</section>
<script src="${pageContext.request.contextPath}/js/ai.js"></script>