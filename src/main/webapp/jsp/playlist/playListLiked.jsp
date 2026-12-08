<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="music-section playlist-page">
    <div class="section-top">
        <div>
            <span class="section-number">LIKED PLAYLIST</span>
            <h2>좋아요 누른 딴거</h2>
            <p>마음에 들어 좋아요를 누른 플레이리스트 목록입니다.</p>
        </div>
        <button type="button" class="more" onclick="location.href='/mypage'">마이페이지로 돌아가기</button>
    </div>

    <c:choose>
        <c:when test="${empty playLists}">
            <div class="playlist-empty">
                아직 좋아요를 누른 플레이리스트가 없습니다.
            </div>
        </c:when>
        <c:otherwise>
            <div class="playlist-grid">
                <c:forEach items="${playLists}" var="p">
                    <article class="playlist" data-id="${p.p_id}" data-title="<c:out value='${p.p_name}' />"
                             onclick="location.href='/pl-c?no=${p.p_id}'">
                        <div class="cover cover-peach has-image">
                            <c:if test="${not empty p.p_img}">
                                <img class="cover-img"
                                     src="${fn:startsWith(p.p_img, 'http') ? p.p_img : '/'.concat(p.p_img)}"
                                     alt="<c:out value='${p.p_name}' />">
                            </c:if>
                            <span class="tag">PLAYLIST</span>
                            <span class="cover-bottom">NO. ${p.p_id}</span>
                            <button type="button" class="play-circle" aria-label="플리 보기">▶</button>
                        </div>

                        <h3><c:out value="${p.p_name}" /></h3>
                        <p class="playlist-desc"><c:out value="${p.p_desc}" /></p>
                        <p class="playlist-meta">
                            @<c:out value="${not empty p.u_nickname ? p.u_nickname : '탈퇴회원'}" /> ·
                            <fmt:formatDate value="${p.p_date}" pattern="yyyy.MM.dd" /> ·
                            <span class="playlist-like-count">♥ ${p.like_count}</span>
                        </p>
                    </article>
                </c:forEach>
            </div>
        </c:otherwise>
    </c:choose>
</section>
