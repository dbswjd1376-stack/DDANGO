<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DDANGO | 도서로 노래 추천</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/booksearch.css">
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/bookplaylist.css">
</head>

<body>

<main class="page-container">

    <!-- 페이지 소개 -->
    <section class="intro-area">



        <span class="intro-label">BOOK TO MUSIC</span>

        <h1>
            책의 분위기를<br>
            <span>음악으로 듣다.</span>
        </h1>

        <p class="intro-description">
            책 속에 남은 감정을 찾아,<br>
            나만의 플레이리스트를 만들어 보세요.
        </p>


        <a class="music-library-card" href="${pageContext.request.contextPath}/plUser-c">
            <span class="music-library-record" aria-hidden="true"></span>
            <span class="music-library-copy">
                <strong>내 플레이리스트</strong>
                <span class="music-library-action">보러 가기 <span aria-hidden="true">↗</span></span>
            </span>
        </a>


        <!-- YOUR BOOK JOURNEY -->
        <section class="journey">

            <div class="journey-heading">
                <span class="section-label">YOUR BOOK JOURNEY</span>
                <span class="journey-number">01 — 04</span>
            </div>

            <p id="journeyText">
                책 선택 전 → 전체 플리
            </p>

        </section>



    </section>


    <!-- 추천 입력 영역 -->
    <section class="recommend-container">

        <form id="searchForm"
              action="${pageContext.request.contextPath}/book-search"
              method="get">

            <!-- 01 BOOK -->
            <section class="form-section">

                <div class="section-heading">
                    <span class="section-label">01 / BOOK</span>
                    <h2>어떤 책을 읽고 있나요?</h2>
                </div>


                <div class="input-group">

                    <label for="bookTitle">
                        도서 제목 <span>필수</span>
                    </label>

                    <input type="text"
                           name="keyword"
                           id="bookTitle"
                           placeholder="예: 운수 좋은 날"
                           required>
					<div class="book-search-result">
							 <div class="book-list"></div>
							<div class="book-preview"></div>
					</div>
                </div>


                <div class="input-group">

                    <label for="bookQuote">
                        도서 문구 <span>선택 사항</span>
                    </label>

                    <textarea name="quote"
                              id="bookQuote"
                              placeholder="마음에 남은 문장을 입력해주세요."></textarea>
                </div>
            </section>


            <hr class="section-divider">


            <!-- 02 MODE -->
            <section class="form-section mode-section">

                <div class="section-heading">
                    <span class="section-label">02 / MODE</span>
                    <h2>어떤 방식으로 추천받을까요?</h2>
                </div>


                <input type="hidden"
                       name="mode"
                       id="mode"
                       value="all">


                <div class="mode-buttons">

                    <button type="button"
                            class="mode-btn active"
                            onclick="selectMode('all', this)">

                        <span class="mode-number">01</span>
                        <strong>전체 플리</strong>

                        <small>
                            책 전체의 분위기
                        </small>

                    </button>


                    <button type="button"
                            class="mode-btn"
                            onclick="selectMode('chapter', this)">

                        <span class="mode-number">02</span>
                        <strong>챕터별 맞춤 플리</strong>

                        <small>
                            챕터마다 달라지는 분위기
                        </small>

                    </button>

                </div>


                <div class="supported-books">

                    <h3>챕터별 추천 지원 도서</h3>

                    <ul class="book-list">
                        <li>변신</li>
                        <li>지킬 박사와 하이드씨</li>
                    </ul>

                    <p class="input-notice">
                        목록에 없는 책은 전체 플리로 추천할 수 있어요.
                    </p>

                </div>

            </section>


            <!-- 검색 버튼 -->
            <div class="search-buttons">

                <button type="submit" class="search-submit">
                    감정 분석하기
                </button>

                <button type="button"
                        class="search-reset"
                        onclick="resetSearch()">
                    선택 초기화
                </button>
<br>
                <!-- 분석 중 안내 문구 전용 -->
                <p id="moodLoading" style="display: none;">
                    책의 분위기를 분석하고 있어요... (최대 30초 정도 걸려요)
                </p>

            </div>


        </form>

    </section>


    <!-- 03 MOOD -->
    <section class="result-section mood-section">

        <div class="section-heading">

            <span class="section-label">03 / MOOD</span>

            <h2>AI가 감정을 분석했어요</h2>

            <p class="section-description">
                책에서 느껴지는 분위기를 확인하고 원하는 감정을 선택해 보세요.
            </p>

        </div>


        <div class="mood-example">

            <span class="sub-label">AI 감정 추천</span>

            <!-- 실제 AI 감정 분석 결과 출력 위치 -->
            <div id="moodResult" class="mood-tags"></div>


        </div>


        <div class="mood-custom">

            <h3>원하는 분위기로 바꿔볼까요?</h3>

            <div class="mood-options">
    <span class="mood-option active">
        <small>01</small>
        <strong>AI PICK</strong>
        <em>기본 감정 조합</em>
    </span>

                <span class="mood-option">
        <small>02</small>
        <strong>ALTERNATIVE</strong>
        <em>두 번째 감정 조합</em>
    </span>

                <span class="mood-option">
        <small>03</small>
        <strong>ALTERNATIVE</strong>
        <em>세 번째 감정 조합</em>
    </span>
            </div>

        </div>

    </section>


    <!-- 04 GENRE + PLAYLIST -->
    <section id="playlistBox"
             class="result-section playlist-section"
             style="display: none;">

        <div class="section-heading">

            <span class="section-label">04 / GENRE</span>

            <h2>어떤 장르로 들을까요?</h2>

        </div>


        <div class="genre-area">

            <select id="genreSelect">
                <option value="pop" selected>팝송</option>
                <option value="jpop">J-pop</option>
                <option value="kpop">K-pop</option>
                <option value="hiphop">힙합</option>
                <option value="ballad">발라드</option>
            </select>

        </div>


        <p class="input-notice">
            장르를 변경하면 선택한 감정은 유지하고
            해당 장르의 플리를 다시 검색해요.
        </p>



        <div class="playlist-area">

            <!-- 플레이리스트 목록 화면 -->
            <div id="book-playlist-list-view">

                <p id="playlistMsg"></p>

                <ul id="playlistList"></ul>
<!-- 챕터별 플레이리스트 영역 -->
<div id="chapterPlaylistContainer"></div>
            </div>

            <!-- 플레이리스트 상세 화면 -->
            <div id="book-playlist-detail" hidden>

                <!-- 플레이리스트 목록으로 돌아가기 -->
                <button type="button" id="book-back-to-playlists">
                    <span class="back-icon" aria-hidden="true"></span>
                    <span>전체 플레이리스트</span>
                </button>
                <div class="book-detail-layout">

                    <!-- 왼쪽: 유튜브 플레이어 + 플리 정보 -->
                    <div class="book-detail-left">

                        <div id="book-music-player-area">
                            <div class="book-album-frame">
                                <img id="book-playlist-cover" alt="" hidden>
                                <iframe
                                        id="book-music-player"
                                        title="YouTube 음악 플레이어"
                                        allow="autoplay; encrypted-media"
                                        allowfullscreen
                                        hidden>
                                </iframe>
                            </div>
                            <p id="book-player-status" role="status"></p>

                        </div>

                        <!-- 선택한 플레이리스트 정보 -->
                        <div id="book-selected-playlist"></div>

                    </div>


                    <!-- 오른쪽: 수록곡 목록 -->
                    <div class="book-detail-right">

                        <h2>수록곡</h2>
                    <!-- 저장할 내 플리 선택 + 전체 추가 버튼 -->
                        <div class="book-save-bar">
                            <select id="book-my-playlist-select" aria-label="저장할 내 플레이리스트">
                                <c:choose>
                                    <c:when test="${empty sessionScope.loginUser}">
                                        <option value="">로그인 후 이용하실 수 있습니다.</option>
                                    </c:when>
                                    <c:when test="${empty playLists}">
                                        <option value="">먼저 플레이리스트를 만들어 주세요</option>
                                    </c:when>
                                    <c:otherwise>
                                        <c:forEach items="${playLists}" var="p">
                                            <option value="${p.p_id}"><c:out value="${p.p_name}"/> </option>
                                        </c:forEach>
                                    </c:otherwise>
                                </c:choose>
                            </select>

                            <button type="button" id="book-add-all-tracks" class="book-add-all-btn">
                                전체 담기 +
                            </button>
                        </div>
                        <p id="trackMsg"></p>

                        <ul id="trackList"></ul>

                    </div>

                </div>

            </div>
        </div>

    </section>


    <!-- 기존 도서 검색 결과 -->
    <section id="searchResult"></section>


</main>


<script src="${pageContext.request.contextPath}/js/book/booksearch.js"></script>
<script src="${pageContext.request.contextPath}/js/book/bookAPI.js"></script>

</body>
</html>