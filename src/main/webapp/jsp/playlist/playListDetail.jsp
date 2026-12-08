<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<script defer src="/js/playlist/playListLike.js"></script>

<section class="music-section playlist-page">

    <!-- 1. 선택한 플레이리스트 전체 내용 (2컬럼 히어로 카드) -->
    <div class="pl-detail-hero">
        <div class="pl-detail-cover-wrap">
            <c:choose>
                <c:when test="${not empty pl.p_img}">
                    <div class="cover has-image">
                        <img class="cover-img"
                             src="${fn:startsWith(pl.p_img, 'http') or fn:startsWith(pl.p_img, '/') ? pl.p_img : '/'.concat(pl.p_img)}"
                             alt="<c:out value='${pl.p_name}' />">
                        <span class="tag">PLAYLIST</span>
                        <span class="cover-bottom">NO. ${pl.p_id}</span>
                    </div>
                </c:when>
                <c:otherwise>
                    <div class="pl-detail-cover-fallback">DDANGO</div>
                </c:otherwise>
            </c:choose>
        </div>

        <div class="pl-detail-info">
            <span class="section-number">PLAYLIST DETAIL / NO. ${pl.p_id}</span>
            <h2><c:out value="${pl.p_name}" /></h2>
            <p class="pl-detail-desc"><c:out value="${pl.p_desc}" /></p>
            <p class="playlist-meta">
                @<c:out value="${not empty pl.u_nickname ? pl.u_nickname : '탈퇴회원'}" /> ·
                <fmt:formatDate value="${pl.p_date}" pattern="yyyy.MM.dd" />
            </p>

            <div class="pl-detail-actions">
                <button type="button" class="pl-like-btn ${liked ? 'is-liked' : ''}"
                        onclick="togglePlaylistLike(this, '${pl.p_id}')">
                    ${liked ? '♥ 좋아요 ' : '♡ 좋아요 '}${empty likeCount ? 0 : likeCount}
                </button>

                <button type="button" class="pl-btn"
                        onclick="location.href='/pl-c'">
                    전체 목록
                </button>

                <!-- 본인 플레이리스트일 때만 수정 버튼 표시 -->
                <c:if test="${canEdit and not empty sessionScope.loginUser and sessionScope.loginUser.u_id == pl.u_id}">
                    <button type="button" class="pl-btn pl-btn-primary"
                            onclick="location.href='/plUpdate-c?no=${pl.p_id}'">
                        플리 수정
                    </button>
                </c:if>
            </div>
        </div>
    </div>

    <!-- 2. 이 플레이리스트에 담긴 노래 목록 (PLAYLIST_MUSIC JOIN REC_SOURCE_TRACK 결과) -->
    <div class="section-top pl-track-header">
        <div>
            <span class="section-number">TRACK LIST</span>
            <h3>수록곡 (${fn:length(musics)}곡)</h3>
        </div>

        <!-- 본인 플레이리스트일 때만 노래 추가 버튼 표시 -->
        <c:if test="${canEdit and not empty sessionScope.loginUser and sessionScope.loginUser.u_id == pl.u_id}">
            <button type="button" class="pl-btn pl-btn-primary"
                    onclick="location.href='/plMusicMain-c?p_id=${pl.p_id}'">
                노래 추가 +
            </button>
        </c:if>
    </div>

    <c:choose>
        <c:when test="${empty musics}">
            <div class="playlist-empty">
                아직 이 플레이리스트에 담긴 노래가 없습니다.
            </div>
        </c:when>
        <c:otherwise>
            <div class="playlist-track-list">
                <c:forEach items="${musics}" var="m" varStatus="st">
                    <div class="pl-track-item">
                        <div class="pl-track-left">
                            <strong class="pl-track-num">${st.count}</strong>

                            <c:choose>
                                <c:when test="${not empty m.image_url}">
                                    <img class="pl-track-thumb"
                                         src="${m.image_url}"
                                         alt="<c:out value='${m.track_name}' />">
                                </c:when>
                                <c:otherwise>
                                    <div class="pl-track-thumb-fallback">
                                        ${fn:startsWith(m.track_key, 'AI_') ? 'AI' : '♪'}
                                    </div>
                                </c:otherwise>
                            </c:choose>

                            <div class="pl-track-meta">
                                <div class="pl-track-title-row">
                                    <span class="pl-track-title"><c:out value="${m.track_name}" /></span>
                                    <c:if test="${fn:startsWith(m.track_key, 'AI_')}">
                                        <span class="pl-ai-badge">AI</span>
                                    </c:if>
                                </div>
                                <div class="pl-track-artist">
                                    <c:out value="${m.artist_name}" />
                                </div>
                            </div>
                        </div>

                        <div class="pl-track-actions">
                            <c:if test="${not empty m.lastfm_url}">
                                <a href="${m.lastfm_url}" target="_blank" rel="noopener noreferrer" class="pl-btn">▶ 듣기</a>
                            </c:if>

                            <!-- 본인 플레이리스트일 때만 수록곡 삭제 -->
                            <c:if test="${canEdit and not empty sessionScope.loginUser and sessionScope.loginUser.u_id == pl.u_id}">
                                <form action="/plMusicDel-c" method="post"
                                      onsubmit="return confirm('이 노래를 플레이리스트에서 뺄까요?');">
                                    <input type="hidden" name="pm_id" value="${m.pm_id}">
                                    <input type="hidden" name="p_id" value="${pl.p_id}">
                                    <button type="submit" class="pl-btn pl-btn-danger">삭제</button>
                                </form>
                            </c:if>
                        </div>
                    </div>
                </c:forEach>
            </div>
        </c:otherwise>
    </c:choose>

</section>
