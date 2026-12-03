<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="music-section playlist-page">
    <div class="section-top">
        <div>
            <span class="section-number">ADD TRACK / NO. ${param.p_id}</span>
            <h2>플레이리스트에 노래 추가</h2>
            <p>노래 제목이나 가수를 검색하거나, 아래 추천 10곡에서 바로 담아보세요.</p>
        </div>

        <button type="button" class="more"
                onclick="location.href='${pageContext.request.contextPath}/plDetail-c?p_id=${param.p_id}'">
            돌아가기
        </button>
    </div>

    <!-- 노래 검색 폼 (GET 방식: 검색어 유지 + p_id 유지) -->
    <form action="${pageContext.request.contextPath}/plMusicMain-c" method="get"
          style="display: flex; gap: 10px; margin-bottom: 28px;">
        <input type="hidden" name="p_id" value="${param.p_id}">
        <input type="text" name="keyword" value="${param.keyword}"
               placeholder="노래 제목 또는 가수 이름을 입력하세요"
               style="flex: 1; padding: 12px 16px; border: 1px solid #111; font-size: 14px;">
        <button type="submit" class="more">검색</button>
        <c:if test="${not empty param.keyword}">
            <button type="button" class="more"
                    onclick="location.href='${pageContext.request.contextPath}/plMusicMain-c?p_id=${param.p_id}'">
                랜덤 10곡 보기
            </button>
        </c:if>
    </form>

    <!-- 검색어 유무에 따른 안내 제목 -->
    <div style="margin-bottom: 14px; font-weight: 700;">
        <c:choose>
            <c:when test="${empty param.keyword}">
                오늘의 랜덤 추천 10곡
            </c:when>
            <c:otherwise>
                "<c:out value="${param.keyword}" />" 검색 결과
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
                    <div class="track-item"
                         style="display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border: 1px solid #111; margin-bottom: 10px;">
                        <div style="display: flex; align-items: center; gap: 14px;">
                            <strong>${st.count}</strong>

                            <c:if test="${not empty t.image_url}">
                                <img src="${t.image_url}" alt="${t.track_name}"
                                     style="width: 52px; height: 52px; object-fit: cover; border: 1px solid #111;">
                            </c:if>

                            <div>
                                <div style="font-weight: 800;"><c:out value="${t.track_name}" /></div>
                                <div style="font-size: 13px; color: #666;">
                                    <c:out value="${t.artist_name}" />
                                </div>
                            </div>
                        </div>

                        <div style="display: flex; align-items: center; gap: 8px;">
                            <c:if test="${not empty t.lastfm_url}">
                                <a href="${t.lastfm_url}" target="_blank" class="more">정보 보기</a>
                            </c:if>

                            <!-- 선택한 곡(track_key)을 PLAYLIST_MUSIC에 추가 -->
                            <form action="${pageContext.request.contextPath}/plMusicMain-c" method="post" style="display: inline;">
                                <input type="hidden" name="p_id" value="${param.p_id}">
                                <input type="hidden" name="track_key" value="${t.track_key}">
                                <button type="submit" class="more">추가 +</button>
                            </form>
                        </div>
                    </div>
                </c:forEach>
            </div>
        </c:otherwise>
    </c:choose>
</section>
