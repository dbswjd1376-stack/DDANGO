<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<script defer src="/js/playlist_music/addmusic.js"></script>
<section class="music-section playlist-page">
    <div class="section-top">
        <div>
            <span class="section-number">ADD TRACK / NO. <c:out value="${param.p_id}" /></span>
            <h2>플레이리스트에 노래 추가</h2>
            <p>노래 제목이나 가수를 검색하거나, 아래 추천 10곡에서 바로 담아보세요.</p>
        </div>

        <button type="button" class="pl-btn"
                onclick="location.href='/plDetail-c?p_id=${param.p_id}'">
            ← 돌아가기
        </button>
    </div>

    <!-- 노래 검색 폼 -->
    <form action="/plMusicMain-c" method="get" class="pl-search-form">
        <input type="hidden" name="p_id" value="<c:out value='${param.p_id}' />">
        <input type="text" name="keyword" class="pl-search-input"
               value="<c:out value='${param.keyword}' />"
               placeholder="노래 제목 또는 가수 이름을 입력하세요">
        <button type="submit" class="pl-btn pl-btn-primary">검색</button>
        <c:if test="${not empty param.keyword}">
            <button type="button" class="pl-btn"
                    onclick="location.href='/plMusicMain-c?p_id=${param.p_id}'">
                랜덤 10곡 보기
            </button>
        </c:if>
    </form>

    <!-- 검색어 유무에 따른 안내 제목 -->
    <div class="pl-search-status">
        <c:choose>
            <c:when test="${empty param.keyword}">
                오늘의 랜덤 추천 10곡
            </c:when>
            <c:otherwise>
                "<c:out value="${param.keyword}" />" 검색 결과 (총 ${totalCount}곡)
            </c:otherwise>
        </c:choose>
    </div>

    <!-- 곡 목록 (랜덤 10곡 또는 검색 결과) -->
    <c:choose>
        <c:when test="${empty tracks}">
            <div class="playlist-empty">
                검색된 노래가 없습니다. 다른 제목이나 가수 이름으로 검색해 보세요.
            </div>
        </c:when>
        <c:otherwise>
            <div class="playlist-track-list">
                <c:forEach items="${tracks}" var="t" varStatus="st">
                    <div class="pl-track-item">
                        <div class="pl-track-left">
                            <strong class="pl-track-num">${empty offset ? st.count : offset + st.count}</strong>

                            <c:choose>
                                <c:when test="${not empty t.image_url}">
                                    <img class="pl-track-thumb"
                                         src="${t.image_url}"
                                         alt="<c:out value='${t.track_name}' />">
                                </c:when>
                                <c:otherwise>
                                    <div class="pl-track-thumb-fallback">
                                        ${fn:startsWith(t.track_key, 'AI_') ? 'AI' : '♪'}
                                    </div>
                                </c:otherwise>
                            </c:choose>

                            <div class="pl-track-meta">
                                <div class="pl-track-title-row">
                                    <span class="pl-track-title"><c:out value="${t.track_name}" /></span>
                                    <c:if test="${fn:startsWith(t.track_key, 'AI_')}">
                                        <span class="pl-ai-badge">AI</span>
                                    </c:if>
                                </div>
                                <div class="pl-track-artist">
                                    <c:out value="${t.artist_name}" />
                                </div>
                            </div>
                        </div>

                        <div class="pl-track-actions">
                            <c:if test="${not empty t.lastfm_url}">
                                <a href="${t.lastfm_url}" target="_blank" rel="noopener noreferrer" class="pl-btn">정보 보기</a>
                            </c:if>

                            <!-- 선택한 곡(track_key)을 PLAYLIST_MUSIC에 추가 -->
                            <button type="button" class="pl-btn pl-btn-primary pl-add-btn"
                                    data-playlist-id="<c:out value='${param.p_id}' />"
                                    data-track-key="<c:out value='${t.track_key}' />"
                                    onclick="addMusic(this)">추가 +</button>
                        </div>
                    </div>
                </c:forEach>
            </div>

            <!-- 검색 결과 페이지네이션 (2페이지 이상일 때만 표시) -->
            <c:if test="${not empty param.keyword and totalPage > 1}">
                <nav class="pl-pagination" aria-label="검색 결과 페이지 이동">
                    <c:if test="${startPage > 1}">
                        <c:url var="prevUrl" value="/plMusicMain-c">
                            <c:param name="p_id" value="${param.p_id}" />
                            <c:param name="keyword" value="${param.keyword}" />
                            <c:param name="page" value="${startPage - 1}" />
                        </c:url>
                        <a href="${prevUrl}" class="pl-page-btn">이전</a>
                    </c:if>

                    <c:forEach begin="${startPage}" end="${endPage}" var="p">
                        <c:url var="pageUrl" value="/plMusicMain-c">
                            <c:param name="p_id" value="${param.p_id}" />
                            <c:param name="keyword" value="${param.keyword}" />
                            <c:param name="page" value="${p}" />
                        </c:url>
                        <a href="${pageUrl}"
                           class="pl-page-btn ${p == currentPage ? 'active' : ''}">${p}</a>
                    </c:forEach>

                    <c:if test="${endPage < totalPage}">
                        <c:url var="nextUrl" value="/plMusicMain-c">
                            <c:param name="p_id" value="${param.p_id}" />
                            <c:param name="keyword" value="${param.keyword}" />
                            <c:param name="page" value="${endPage + 1}" />
                        </c:url>
                        <a href="${nextUrl}" class="pl-page-btn">다음</a>
                    </c:if>
                </nav>
            </c:if>
        </c:otherwise>
    </c:choose>
</section>
