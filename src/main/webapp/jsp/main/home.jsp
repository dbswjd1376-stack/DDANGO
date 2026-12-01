<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

    <section class="hero">
        <div>
            <span class="kicker">NOT THAT ONE. THIS ONE.</span>
            <h1>그거 말고,<br><em>딴거.</em></h1>
            <p class="hero-description">
                맨날 듣던 노래 말고, 새로운 취향.<br>
                내 기분에 맞는 음악부터 책 속의 한 장면까지.<br>
                오늘의 딴거를 발견해 보세요.
            </p>

            <div class="hero-actions">
                <a href="${pageContext.request.contextPath}/pl-c"><button class="primary" >
                    플리 구경하기 ↗
                </button></a>

                <button onclick=location.href="/plAdd-c">
                    내 플리 만들기
                </button>
                </form>
            </div>
        </div>

        <div class="record-art">
            <div class="record">
                <div class="record-center">딴거!</div>
            </div>
            <span class="record-sticker" id="ajax-test">NEW<br>MOOD!</span>
            <script src="/js/test.js"></script>
        </div>
    </section>

    <div class="marquee">
        <div class="marquee-track">
            <span>DDANGO ★ DIFFERENT MUSIC ★ NEW MOOD ★ NOT THAT ONE ★ </span>
            <span>DDANGO ★ DIFFERENT MUSIC ★ NEW MOOD ★ NOT THAT ONE ★ </span>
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
            <button class="more" onclick="comingSoon()">모두 보기 ↗</button>
        </div>

        <div class="playlist-grid">
            <c:forEach items="${editorPlayLists}" var="p">
                <article class="playlist" data-id="${p.p_id}" data-title="${p.p_name}">
                    <div class="cover cover-peach has-image">
                        <c:if test="${not empty p.p_img}">
                            <img class="cover-img" src="${p.p_img}" alt="${p.p_name}">
                        </c:if>
                        <span class="tag">EDITOR'S PICK</span>
                        <span class="cover-bottom">NO. ${p.p_id}</span>
                        <button class="play-circle" aria-label="플리 보기">▶</button>
                    </div>
                    <h3><c:out value="${p.p_name}" /></h3>
                    <p class="playlist-desc"><c:out value="${p.p_desc}" /></p>
                    <p class="playlist-meta">
                        <fmt:formatDate value="${p.p_date}" pattern="yyyy.MM.dd" />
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
        <button onclick=location.href="/plAdd-c">내 플레이리스트 만들기 ↗</button>
    </section>

    <!-- 유저 플리 -->
    <section class="music-section">
        <div class="section-top">
            <div>
                <span class="section-number">02 / FROM OUR PEOPLE</span>
                <h2>남의 취향도 꽤 괜찮아.</h2>
                <p>누군가의 하루가 담긴 플레이리스트.</p>
            </div>
            <button class="more" onclick="location.href='${pageContext.request.contextPath}/pl-c'">모두 보기 ↗</button>
        </div>

        <div class="playlist-grid">
            <c:forEach items="${randomPlayLists}" var="p">
                <article class="playlist" data-id="${p.p_id}" data-title="${p.p_name}">
                    <div class="cover cover-red has-image">
                        <c:if test="${not empty p.p_img}">
                            <img class="cover-img" src="${p.p_img}" alt="${p.p_name}">
                        </c:if>
                        <span class="tag">USER MIX</span>
                        <span class="cover-bottom">NO. ${p.p_id}</span>
                        <button class="play-circle" aria-label="플리 보기">▶</button>
                    </div>
                    <h3><c:out value="${p.p_name}" /></h3>
                    <p class="playlist-desc"><c:out value="${p.p_desc}" /></p>
                    <p class="playlist-meta">
                        <fmt:formatDate value="${p.p_date}" pattern="yyyy.MM.dd" />
                    </p>
                </article>
            </c:forEach>
        </div>
    </section>

    <!-- AI 자작곡 -->
    <section class="music-section">
        <div class="section-top">
            <div>
                <span class="section-number">03 / NEW SOUND LAB</span>
                <h2>세상에 없던 소리.</h2>
                <p>AI로 만든 새로운 자작곡 플레이리스트.</p>
            </div>
            <button class="more" onclick="comingSoon()">모두 보기 ↗</button>
        </div>

        <div class="playlist-grid">
            <article class="playlist featured"
                     data-title="말 없는 위로">
                <div class="cover cover-dark">
                    <span class="tag">AI ORIGINAL</span>
                    <strong class="cover-word">괜찮지<br>않아도.</strong>
                    <span class="cover-bottom">SOUND LAB / 01</span>
                    <button class="play-circle" aria-label="플리 보기">▶</button>
                </div>
                <h3>말 없는 위로</h3>
                <p>AI 자작곡 · 7곡</p>
            </article>

            <article class="playlist"
                     data-title="여름밤 옥상">
                <div class="cover cover-purple">
                    <span class="tag">AI ORIGINAL</span>
                    <strong class="cover-word">여름의<br>끝</strong>
                    <span class="cover-bottom">SOUND LAB / 02</span>
                    <button class="play-circle" aria-label="플리 보기">▶</button>
                </div>
                <h3>여름밤 옥상</h3>
                <p>AI 자작곡 · 10곡</p>
            </article>

            <article class="playlist"
                     data-title="잔잔한 소설 한 챕터">
                <div class="cover cover-green">
                    <span class="tag">AI ORIGINAL</span>
                    <strong class="cover-word">다음<br>페이지</strong>
                    <span class="cover-bottom">SOUND LAB / 03</span>
                    <button class="play-circle" aria-label="플리 보기">▶</button>
                </div>
                <h3>잔잔한 소설 한 챕터</h3>
                <p>AI 자작곡 · 9곡</p>
            </article>
        </div>
    </section>
