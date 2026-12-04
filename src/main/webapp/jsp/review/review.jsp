<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>

<section class="review-page">

    <!-- 1. 리뷰 게시판 제목 -->
    <div class="review-title">
        <span class="review-kicker">
            DDANGO COMMUNITY / REVIEW
        </span>
        <h1>REVIEW</h1>
        <p>
            음악에 대한 감상과 나만의 이야기를 자유롭게 남겨보세요!
        </p>
    </div>

    <!-- 2. 리뷰 목록 상단 -->
    <div class="review-list-top">
        <div class="review-list-heading">
            <h2>전체 리뷰</h2>
            <span>TOTAL ${totalCount}</span>
        </div>

        <button type="button"
                class="review-write-button"
                onclick="location.href='${pageContext.request.contextPath}/reviewAdd'">
            리뷰 작성 +
        </button>

    </div>


    <!-- 3. 리뷰 게시판 목록 -->
    <div class="review-table-wrap">
        <table class="review-table">
            <thead>
            <tr>
                <th class="review-number">번호</th>
                <th class="review-subject">제목</th>
                <th class="review-author">작성자</th>
                <th class="review-date">작성일</th>
            </tr>
            </thead>

            <tbody>

            <c:choose>

                <%-- 리뷰 조회 실패 --%>
                <c:when test="${not empty reviewError}">

                    <tr>
                        <td colspan="4" class="review-empty">

                            <c:out value="${reviewError}"/>

                        </td>
                    </tr>

                </c:when>


                <%-- 등록된 리뷰가 없는 경우 --%>
                <c:when test="${empty reviews}">

                    <tr>
                        <td colspan="4" class="review-empty">
                            아직 등록된 리뷰가 없습니다.
                            <br>
                            첫 번째 리뷰를 작성해 보세요!
                        </td>
                    </tr>
                </c:when>


                <%-- 등록된 리뷰가 있는 경우 --%>
                <c:otherwise>
                    <c:forEach items="${reviews}" var="r">

                        <tr>
                            <!-- 리뷰 번호 -->
                            <td class="review-number">
                                <c:out value="${r.r_id}"/>
                            </td>


                            <!-- 리뷰 제목 -->
                            <td class="review-subject">
                                <a href="${pageContext.request.contextPath}/reviewDetail?r_id=${r.r_id}"
                                   class="review-detail-link" style="color: #20221e">
                                    <c:out value="${r.r_title}"/>
                                </a>
                            </td>


                            <!-- 작성자 닉네임 -->
                            <td class="review-author">

                                <c:out value="${r.u_nickname}"/>

                            </td>


                            <!-- 리뷰 작성일 -->
                            <td class="review-date">

                                <fmt:formatDate
                                        value="${r.r_created_at}"
                                        pattern="yyyy.MM.dd"/>

                            </td>

                        </tr>

                    </c:forEach>

                </c:otherwise>

            </c:choose>

            </tbody>

        </table>

    </div>
    <div class="review-pagination">

        <!-- 이전 페이지 -->
        <c:if test="${currentPage > 1}">

            <a href="${pageContext.request.contextPath}/review?page=${currentPage - 1}"
               class="review-page-button">
                ‹
            </a>

        </c:if>


        <!-- 페이지 번호 -->
        <c:forEach begin="1" end="${totalPage}" var="p">

            <a href="${pageContext.request.contextPath}/review?page=${p}"
               class="review-page-button ${currentPage == p ? 'active' : ''}">
                    ${p}
            </a>

        </c:forEach>


        <!-- 다음 페이지 -->
        <c:if test="${currentPage < totalPage}">

            <a href="${pageContext.request.contextPath}/review?page=${currentPage + 1}"
               class="review-page-button">
                ›
            </a>

        </c:if>

    </div>

</section>