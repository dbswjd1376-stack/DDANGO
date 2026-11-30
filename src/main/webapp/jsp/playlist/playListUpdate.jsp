<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="music-section playlist-page">
    <div class="add-playlist">
        <h1>플레이 리스트 수정하기</h1>
        <br>

        <!-- 파일 업로드를 포함하므로 POST + multipart/form-data 사용 -->
        <form action="${pageContext.request.contextPath}/plUpdate-c" method="POST" enctype="multipart/form-data">
            <!-- 수정 대상 번호(no)와 이미지 미변경 시 유지할 기존 경로(old_img) 전달 -->
            <input type="hidden" name="no" value="${pl.p_id}">
            <input type="hidden" name="old_img" value="${pl.p_img}">

            <!-- 기존 대표 사진이 있으면 미리보기로 표시 -->
            <c:if test="${not empty pl.p_img}">
                <div>
                    현재 대표 사진<br>
                    <img src="${fn:startsWith(pl.p_img, 'http') ? pl.p_img : pageContext.request.contextPath.concat('/').concat(pl.p_img)}" alt="${pl.p_name}" style="max-width: 200px;">
                </div>
                <br>
            </c:if>

            <!-- 새 사진을 선택하지 않아도 기존 사진이 유지되도록 required 생략 -->
            플레이 리스트 대표 사진 <input type="file" name="pl_img" accept="image/*"> <br>
            플레이 리스트 제목 <input name="pl_name" value="${pl.p_name}" placeholder="제목을 입력해주세요" required> <br>
            플레이 리스트 설명 <textarea name="pl_desc" placeholder="플레이 리스트 설명을 입력해주세요" required>${pl.p_desc}</textarea> <br>

            <button type="submit">수정 완료</button>
            <button type="button" onclick="location.href='${pageContext.request.contextPath}/plUser-c'">취소</button>
        </form>
    </div>
</section>
