<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="music-section playlist-page">
    <div class="section-top">
        <c:choose>
            <c:when test="${isEditorView}">
                <div>
                    <span class="section-number">01 / EDITOR'S PICK</span>
                    <h2>우리가 먼저 들어봤어.</h2>
                    <p>개발자(sb)가 직접 고른 플레이리스트 전체 목록입니다.</p>
                </div>
                <button type="button" class="more" onclick="location.href='/pl-c'">전체 목록 보기</button>
            </c:when>
            <c:otherwise>
                <div>
                    <span class="section-number">ALL PLAYLISTS / DISCOVER</span>
                    <h2>지금 올라온 딴거들.</h2>
                    <p>다른 사람들의 취향이 담긴 플레이리스트를 구경해 보세요.</p>
                </div>
                <button type="button" class="more" onclick="location.href='/plAdd-c'">플리 만들기 +</button>
            </c:otherwise>
        </c:choose>
    </div>

    <c:choose>
        <c:when test="${empty playLists}">
            <div class="playlist-empty">
                아직 등록된 플레이리스트가 없습니다.
            </div>
        </c:when>
        <c:otherwise>
            <div class="playlist-grid">
                <c:forEach items="${playLists}" var="p">
                    <article class="playlist" data-id="${p.p_id}" data-title="<c:out value='${p.p_name}' />"
                             onclick="location.href='/pl-c?no=${p.p_id}'">
                        <div class="cover cover-peach has-image">
                            <c:if test="${not empty p.p_img}">
                                <img class="cover-img" src="${p.p_img}" alt="<c:out value='${p.p_name}' />">
                            </c:if>

                            <span class="tag"> ${isEditorView ? "EDITOR&#39;S PICK" : "PLAYLIST"} </span>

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
