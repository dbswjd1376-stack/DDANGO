<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fmt" uri="http://java.sun.com/jsp/jstl/fmt" %>

<section class="review-page">

  <!-- 1. 페이지 제목 -->
  <div class="review-title">

        <span class="review-kicker">
            DDANGO COMMUNITY / REVIEW
        </span>

    <h1>REVIEW</h1>

    <p>음악에 대한 감상과 나만의 이야기를 자유롭게 남겨보세요!</p>

  </div>


  <!-- 2. 리뷰 상세 영역 -->
  <div class="review-detail-box">

    <div class="review-detail-top">

            <span class="review-detail-number">
                REVIEW / NO. ${review.r_id}
            </span>

      <span class="review-detail-category">
                DDANGO COMMUNITY
            </span>

    </div>


    <!-- 리뷰 제목 -->
    <h2 class="review-detail-title">
      <c:out value="${review.r_title}"/>
    </h2>


    <!-- 3. 작성자 및 작성일 -->
    <div class="review-detail-meta">

      <div class="review-detail-writer">

        <span>작성자</span>

        <strong>
          <c:out value="${review.u_nickname}"/>
        </strong>

      </div>

      <div class="review-detail-date">

        <span>작성일</span>

        <fmt:formatDate value="${review.r_created_at}" pattern="yyyy.MM.dd HH:mm"/>

      </div>


      <!-- 수정한 기록이 있는 경우에만 표시 -->
      <c:if test="${not empty review.r_updated_at}">

        <div class="review-detail-date">

          <span>수정일</span>

          <fmt:formatDate value="${review.r_updated_at}" pattern="yyyy.MM.dd HH:mm"/>

        </div>

      </c:if>

    </div>


    <!-- 4. 리뷰 내용 -->
    <div class="review-detail-content"><c:out value="${review.r_content}"/></div>


    <!-- 5. 하단 버튼 -->
    <div class="review-detail-actions">

      <a href="${pageContext.request.contextPath}/review" class="review-cancel-button">
        ← 목록으로
      </a>


      <!-- 본인이 작성한 리뷰인 경우 -->
      <c:if test="${sessionScope.loginUser.u_id == review.u_id}">

        <div class="review-owner-actions">

          <button type="button"
                  class="review-edit-button"
                  onclick="location.href='${pageContext.request.contextPath}/reviewUpdate?r_id=${review.r_id}'">
            수정
          </button>

          <form action="${pageContext.request.contextPath}/reviewDelete"
                method="post"
                class="review-delete-form"
                onsubmit="return confirm('정말 삭제할건가요???');">

            <input type="hidden"
                   name="r_id"
                   value="${review.r_id}">

            <button type="submit"
                    class="review-delete-button">
              삭제
            </button>

          </form>

        </div>

      </c:if>

    </div>

  </div>

</section>