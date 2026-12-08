<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="music-section playlist-page">

    <div class="add-playlist">

        <!-- 페이지 제목 -->
        <div class="pl-add-title">

            <span class="pl-add-kicker">
                DDANGO / MAKE YOUR OWN MIX
            </span>

            <h1>나만의 플레이리스트 만들기</h1>

            <p>내 취향으로 가득한 플레이리스트를 만들어보세요!</p>

        </div>


        <!-- 플레이리스트 작성 박스 -->
        <div class="pl-add-box">

            <div class="pl-add-heading">

                <h2>플레이리스트 만들기</h2>

                <span>CREATE YOUR MIX.</span>

            </div>


            <form action="/plAdd-c"
                  method="POST"
                  enctype="multipart/form-data"
                  class="pl-add-form">

                <div class="pl-add-grid">

                    <!-- 왼쪽 : 대표 사진 -->
                    <div class="pl-add-field">

                        <label for="pl_img">대표 이미지</label>

                        <div class="pl-upload-box">

                            <!-- 기본 LP 레코드 이미지 -->
                            <div class="pl-upload-record" id="defaultRecord">
                                <div class="pl-upload-record-center">
                                    DDANGO
                                </div>

                            </div>

                            <!-- 선택한 사진 미리보기 -->
                            <img id="playlistPreview"
                                 class="pl-cover-preview"
                                 alt="플레이리스트 대표 사진 미리보기"
                                 hidden>

                            <strong>나만의 앨범 커버</strong>

                            <input type="file"
                                   id="pl_img"
                                   name="pl_img"
                                   accept="image/*"
                            required>

                        </div>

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
                                      placeholder="플레이리스트에 대한 설명을 적어주세요"
                                      maxlength="100"
                                      required></textarea>

                        </div>

                    </div>

                </div>


                <!-- 하단 등록 버튼 -->
                <div class="pl-add-actions">

                    <button type="submit"
                            class="pl-add-submit">

                        플레이리스트 만들기

                    </button>

                </div>

            </form>

        </div>

    </div>

</section>


<script src="${pageContext.request.contextPath}/js/playlist/playlistAdd.js"></script>