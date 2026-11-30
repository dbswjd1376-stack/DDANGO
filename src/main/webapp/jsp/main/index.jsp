<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>DDANGO | 그거 말고 딴거</title>

    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Noto+Sans+KR:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet">

    <!-- 공통 CSS -->
    <link rel="stylesheet"
          href="/css/index.css">

    <!-- 로그인 페이지 CSS -->
    <c:if test="${content == '/jsp/main/login.jsp'}">

        <link rel="stylesheet"
              href="${pageContext.request.contextPath}/css/signup.css">

        <link rel="stylesheet"
              href="${pageContext.request.contextPath}/css/login.css">
    </c:if>

    <!-- 회원가입 페이지 CSS -->
    <c:if test="${content == '/jsp/main/signup.jsp'}">
        <link rel="stylesheet"
              href="${pageContext.request.contextPath}/css/signup.css">
    </c:if>


    <!-- 마이페이지 CSS -->
    <c:if test="${content == '/jsp/main/mypage.jsp'}">
        <link rel="stylesheet"
              href="${pageContext.request.contextPath}/css/mypage.css">
    </c:if>

    <!-- 공지사항 CSS -->
    <c:if test="${content == '/jsp/notice/notice.jsp'}">
        <link rel="stylesheet"
              href="${pageContext.request.contextPath}/css/notice.css">
    </c:if>

</head>

<body>

<header>
    <div class="header-inner">

        <a href="${pageContext.request.contextPath}/main" class="logo">

            DDANGO<span>딴거</span>
        </a>


        <nav>

            <a href="${pageContext.request.contextPath}/main">
                DISCOVER
            </a>

            <a href="${pageContext.request.contextPath}/emotion">
                감정별 노래추천
            </a>

            <a href="${pageContext.request.contextPath}/jsp/book/bookSearch.jsp">
                도서로 노래추천
            </a>

        </nav>

        <div class="header-auth">

            <c:choose>

                <%-- 비로그인 상태 --%>
                <c:when test="${empty sessionScope.loginUser}">

                    <a href="${pageContext.request.contextPath}/signup" class="header-signup">
                        회원가입
                    </a>

                    <a href="${pageContext.request.contextPath}/login" class="login">

                        로그인 ↗
                    </a>

                </c:when>

                <%-- 로그인 상태 --%>
                <c:otherwise>

    <span class="header-nickname">
        <c:out value="${sessionScope.loginUser.u_nickname}"/>님
    </span>

                    <a href="${pageContext.request.contextPath}/mypage"
                       class="mypage-link">
                        마이페이지
                    </a>

                    <form action="${pageContext.request.contextPath}/logout"
                          method="post" class="logout-form">

                        <button type="submit" class="logout">
                            로그아웃 ↗
                        </button>

                    </form>

                </c:otherwise>

            </c:choose>

        </div>

    </div>
</header>
<main>
    <jsp:include page="${content}" />
</main>

<!-- FOOTER -->
<footer class="dd-footer">

    <div class="dd-footer-inner">

        <!-- 상단 : 공지사항 -->
        <div class="dd-footer-top">

            <div class="dd-footer-notice">

                <a href="${pageContext.request.contextPath}/notice"
                   class="dd-footer-link">
                    공지사항
                </a>

                <span>
                    DDANGO의 새로운 소식을 확인해 보세요.
                </span>

            </div>

        </div>


        <!-- 중단 : 브랜드 소개 -->
        <div class="dd-footer-middle">

            <div class="dd-footer-brand">

                <div class="dd-footer-logo">

                    DDANGO<span>딴거</span>

                    <div class="dd-footer-dots">
                        <i></i>
                        <i></i>
                        <i></i>
                        <i></i>
                    </div>

                </div>

                <p>당신의 감정과 취향을 음악으로 연결합니다.</p>

                <p>일상 속 새로운 취향을 발견하는 음악 큐레이션 서비스.</p>

            </div>


            <div class="dd-footer-slogan">

                <strong>
                    YOUR MOOD,<br>
                    YOUR MUSIC.
                </strong>

                <span>FIND YOUR DDANGO.</span>

            </div>

        </div>


        <!-- 하단 : 이용약관 및 개인정보처리방침 -->
        <div class="dd-footer-bottom">

            <button type="button"
                    class="dd-footer-link"
                    onclick="">
                이용약관
            </button>

            <span class="dd-footer-line"></span>

            <button type="button"
                    class="dd-footer-link privacy"
                    onclick="">
                개인정보처리방침
            </button>

            <span class="dd-footer-line"></span>

            <span class="dd-footer-copyright">
                © 2026 DDANGO. All rights reserved.
            </span>

        </div>

    </div>

</footer>



<script>
    const isNotLogin = ${empty sessionScope.loginUser};
    const contextPath = "${pageContext.request.contextPath}";
</script>

<script src="${pageContext.request.contextPath}/js/main/index.js"></script>

<!-- 공지사항 JavaScript -->
<c:if test="${content == '/jsp/notice/notice.jsp'}">
    <script src="${pageContext.request.contextPath}/js/main/notice.js"></script>
</c:if>

</body>
</html>
