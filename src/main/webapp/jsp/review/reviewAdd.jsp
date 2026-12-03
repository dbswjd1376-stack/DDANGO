<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<section class="review-page">

    <!-- 1. 페이지 제목 -->
    <div class="review-title">

        <span class="review-kicker">
            DDANGO COMMUNITY / WRITE
        </span>

        <h1>REVIEW</h1>

        <p>음악에 대한 감상과 새로운 취향을 공유해 보세요!</p>

    </div>


    <!-- 2. 리뷰 작성 영역 -->
    <div class="review-form-box">

        <div class="review-form-heading">
            <h2>리뷰 작성</h2>
            <span>WRITE YOUR REVIEW.</span>
        </div>


        <!-- 3. 오류 메시지 -->
        <c:if test="${not empty reviewMessage}">

            <div class="review-message">
                <c:out value="${reviewMessage}"/>
            </div>

        </c:if>


        <!-- 4. 리뷰 작성 폼 -->
        <form class="review-form"
              action="${pageContext.request.contextPath}/reviewAdd"
              method="post">

            <!-- 보안 토큰 -->
            <input type="hidden"
                   name="token"
                   value="${sessionScope.reviewToken}">


            <!-- 작성자 -->
            <div class="review-field">

                <label>작성자</label>

                <div class="review-writer">
                    <c:out value="${sessionScope.loginUser.u_nickname}"/>
                </div>

            </div>


            <!-- 리뷰 제목 -->
            <div class="review-field">

                <label for="r_title">제목</label>

                <input type="text"
                       id="r_title"
                       name="r_title"
                       placeholder="리뷰 제목을 입력해 주세요."
                       maxlength="100"
                       value="<c:out value='${param.r_title}'/>"
                       required>

            </div>


            <!-- 리뷰 내용 -->
            <div class="review-field">

                <label for="r_content">내용</label>

                <textarea id="r_content"
                          name="r_content"
                          placeholder="쓰고 싶은 이야기를 자유롭게 남겨주세요."
                          maxlength="1000"
                          required><c:out value="${param.r_content}"/></textarea>

                <span class="review-field-caption">
                    최대 1,000자
                </span>

            </div>


            <!-- 5. 하단 버튼 -->
            <div class="review-form-actions">

                <a href="${pageContext.request.contextPath}/review"
                   class="review-cancel-button">
                    취소
                </a>

                <button type="submit"
                        class="review-submit-button">
                    리뷰 등록
                </button>

            </div>

        </form>

    </div>

</section>