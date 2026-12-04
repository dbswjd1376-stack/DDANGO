<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<section class="review-page">

  <!-- 1. 페이지 제목 -->
  <div class="review-title">

        <span class="review-kicker">
            DDANGO COMMUNITY / EDIT
        </span>

    <h1>MY REVIEW</h1>

    <p>작성했던 리뷰를 자유롭게 수정하세요.</p>

  </div>


  <!-- 2. 리뷰 수정 영역 -->
  <div class="review-form-box">

    <div class="review-form-heading">

      <h2>리뷰 수정</h2>

      <span>EDIT YOUR REVIEW.</span>

    </div>


    <!-- 오류 메시지 -->
    <c:if test="${not empty reviewMessage}">

      <div class="review-message">

        <c:out value="${reviewMessage}"/>

      </div>

    </c:if>


    <!-- 리뷰 수정 폼 -->
    <form class="review-form"
          action="${pageContext.request.contextPath}/reviewUpdate"
          method="post">

      <!-- 수정할 리뷰 번호 -->
      <input type="hidden"
             name="r_id"
             value="${review.r_id}">

      <!-- 작성자 -->
      <div class="review-field">

        <label>작성자</label>

        <div class="review-writer">

          <c:out value="${review.u_nickname}"/>

        </div>

      </div>


      <!-- 제목 -->
      <div class="review-field">

        <label for="r_title">제목</label>

        <input type="text"
               id="r_title"
               name="r_title"
               maxlength="100"
               value="<c:out value='${review.r_title}'/>"
               required>

      </div>


      <!-- 내용 -->
      <div class="review-field">

        <label for="r_content">내용</label>

        <textarea id="r_content"
                  name="r_content"
                  maxlength="1000"
                  required><c:out value="${review.r_content}"/></textarea>

        <span class="review-field-caption">
                    최대 1,000자
                </span>

      </div>


      <!-- 하단 버튼 -->
      <div class="review-form-actions">

        <a href="${pageContext.request.contextPath}/reviewDetail?r_id=${review.r_id}"
           class="review-cancel-button">

          취소

        </a>

        <button type="submit"
                class="review-submit-button">

          수정 완료

        </button>

      </div>

    </form>

  </div>

</section>