<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ taglib prefix="fn" uri="http://java.sun.com/jsp/jstl/functions" %>
<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="music-section playlist-page">

    <div class="add-playlist">

        <!-- 페이지 제목 -->
        <div class="pl-add-title">

            <span class="pl-add-kicker">
                DDANGO / EDIT YOUR MIX
            </span>

            <h1>플레이리스트 수정하기</h1>

            <p>나만의 플레이리스트를 새로운 모습으로 바꿔보세요.</p>

        </div>


        <!-- 플레이리스트 수정 영역 -->
        <div class="pl-add-box">

            <div class="pl-add-heading">

                <h2>플레이리스트 수정</h2>
                <span>EDIT YOUR MIX.</span>

            </div>


            <!-- 파일 업로드를 포함하므로 POST + multipart/form-data 사용 -->
            <form action="/plUpdate-c"
                  method="POST"
                  enctype="multipart/form-data"
                  class="pl-add-form">

                <!-- 수정 대상 번호(no)와 이미지 미변경 시 유지할 기존 경로(old_img) 전달 -->
                <input type="hidden" name="no" value="${pl.p_id}">
                <input type="hidden" name="old_img" value="${pl.p_img}">


                <div class="pl-add-grid">

                    <!-- 왼쪽 : 대표 이미지 -->
                    <div class="pl-add-field">

                        <label for="pl_img">대표 이미지</label>

                        <div class="pl-upload-box">

                            <!-- 기존 대표 사진이 있으면 미리보기로 표시 (새 사진 선택 시 즉시 교체) -->
                            <img class="pl-current-image"
                                 id="playlistPreview"
                                 <c:if test="${not empty pl.p_img}">
                                     src="${fn:startsWith(pl.p_img, 'http') ? pl.p_img : '/'.concat(pl.p_img)}"
                                 </c:if>
                                 alt="<c:out value='${pl.p_name}'/>"
                                 <c:if test="${empty pl.p_img}">hidden</c:if>>

                            <!-- 기존 대표 이미지가 없는 경우 -->
                            <div class="pl-upload-record"
                                 id="defaultRecord"
                                 <c:if test="${not empty pl.p_img}">hidden</c:if>>

                                <div class="pl-upload-record-center">
                                    DDANGO
                                </div>

                            </div>


                            <strong>플레이리스트 대표 이미지</strong>

                            <!-- 새 사진을 선택하지 않아도 기존 사진이 유지되도록 required 생략 -->
                            <input type="file"
                                   id="pl_img"
                                   name="pl_img"
                                   accept="image/*">

                        </div>

                        <span class="pl-add-caption">
                            새 사진을 선택하지 않으면 기존 사진이 유지됩니다.
                        </span>

                    </div>


                    <!-- 오른쪽 : 제목 및 설명 -->
                    <div class="pl-add-info">

                        <div class="pl-add-field">

                            <label for="pl_name">
                                플레이리스트 제목
                            </label>

                            <input type="text"
                                   id="pl_name"
                                   name="pl_name"
                                   value="<c:out value='${pl.p_name}'/>"
                                   placeholder="제목을 입력해주세요"
                                   maxlength="30"
                                   required>

                        </div>


                        <div class="pl-add-field">

                            <label for="pl_desc">
                                플레이리스트 설명
                            </label>

                            <textarea id="pl_desc"
                                      name="pl_desc"
                                      placeholder="플레이 리스트 설명을 입력해주세요"
                                      maxlength="100"
                                      required><c:out value="${pl.p_desc}"/></textarea>

                        </div>

                    </div>

                </div>


                <!-- 하단 버튼 -->
                <div class="pl-add-actions">

                    <button type="button"
                            class="pl-update-cancel"
                            onclick="location.href='/plUser-c'">
                        취소
                    </button>

                    <button type="submit"
                            class="pl-add-submit">
                        수정 완료
                    </button>

                </div>

            </form>

        </div>

    </div>

</section>

<script defer src="${pageContext.request.contextPath}/js/playlist/playlistAdd.js"></script>