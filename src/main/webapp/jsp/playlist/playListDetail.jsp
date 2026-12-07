<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<script defer src="/js/playlist/playListLike.js"></script>

<section class="music-section playlist-page">

    <!-- 1. 선택한 플레이리스트 전체 내용 -->
    <div class="section-top">
        <div>
            <span class="section-number">PLAYLIST DETAIL / NO. ${pl.p_id}</span>
            <h2><c:out value="${pl.p_name}" /></h2>
            <p><c:out value="${pl.p_desc}" /></p>
            <p class="playlist-meta">
                작성자 #${pl.u_id} ·
                <fmt:formatDate value="${pl.p_date}" pattern="yyyy.MM.dd" />
            </p>
        </div>

        <div>
            <button type="button" class="more"
                    onclick="togglePlaylistLike(this, '${pl.p_id}')">
                ${liked ? '♥ 좋아요 ' : '♡ 좋아요 '}${empty likeCount ? 0 : likeCount}
            </button>

            <button type="button" class="more"
                    onclick="location.href='/pl-c'">
                전체 목록
            </button>

            <!-- 본인 플레이리스트일 때만 수정 버튼 표시 -->
            <c:if test="${canEdit and not empty sessionScope.loginUser and sessionScope.loginUser.u_id == pl.u_id}">
                <button type="button" class="more"
                        onclick="location.href='/plUpdate-c?no=${pl.p_id}'">
                    플리 수정
                </button>
            </c:if>
        </div>
    </div>

    <!-- 대표 커버 이미지 -->
    <c:if test="${not empty pl.p_img}">
        <div style="max-width: 320px; margin-bottom: 32px;">
            <div class="cover cover-peach has-image">
                <img class="cover-img"
                     src="${fn:startsWith(pl.p_img, 'http') ? pl.p_img : '/'.concat(pl.p_img)}"
                     alt="${pl.p_name}">
                <span class="tag">PLAYLIST</span>
                <span class="cover-bottom">NO. ${pl.p_id}</span>
            </div>
        </div>
    </c:if>

    <!-- 2. 이 플레이리스트에 담긴 노래 목록 (PLAYLIST_MUSIC JOIN REC_SOURCE_TRACK 결과) -->
    <div class="section-top" style="margin-top: 20px;">
        <div>
            <span class="section-number">TRACK LIST</span>
            <h3>수록곡 (${fn:length(musics)}곡)</h3>
        </div>

        <!-- 본인 플레이리스트일 때만 노래 추가 버튼 표시 -->
        <c:if test="${canEdit and not empty sessionScope.loginUser and sessionScope.loginUser.u_id == pl.u_id}">
            <button type="button" class="more"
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
                    <div class="track-item" style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border: 1px solid #111; margin-bottom: 10px;">
                        <div style="display: flex; align-items: center; gap: 14px;">
                            <strong>${st.count}</strong>

                            <c:if test="${not empty m.image_url}">
                                <img src="${m.image_url}" alt="${m.track_name}"
                                     style="width: 52px; height: 52px; object-fit: cover; border: 1px solid #111;">
                            </c:if>

                            <div>
                                <div style="font-weight: 800;"><c:out value="${m.track_name}" /></div>
                                <div style="font-size: 13px; color: #666;">
                                    <c:out value="${m.artist_name}" />
                                </div>
                            </div>
                        </div>

                        <div style="display: flex; align-items: center; gap: 8px;">
                            <c:if test="${not empty m.lastfm_url}">
                                <a href="${m.lastfm_url}" target="_blank" class="more">▶ 듣기</a>
                            </c:if>

                            <!-- 본인 플레이리스트일 때만 수록곡 삭제 -->
                            <c:if test="${canEdit and not empty sessionScope.loginUser and sessionScope.loginUser.u_id == pl.u_id}">
                                <form action="/plMusicDel-c" method="post"
                                      onsubmit="return confirm('이 노래를 플레이리스트에서 뺄까요?');" style="display: inline;">
                                    <input type="hidden" name="pm_id" value="${m.pm_id}">
                                    <input type="hidden" name="p_id" value="${pl.p_id}">
                                    <button type="submit" class="more">삭제</button>
                                </form>
                            </c:if>
                        </div>
                    </div>
                </c:forEach>
            </div>
        </c:otherwise>
    </c:choose>

</section>
