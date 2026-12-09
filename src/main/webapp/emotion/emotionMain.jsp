<%--
  Created by IntelliJ IDEA.
  User: thrma
  Date: 2026-11-24
  Time: 오전 11:18
  To change this template use File | Settings | File Templates.
--%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<script defer src="${pageContext.request.contextPath}/js/emotionJS/ApiJs.js"></script>
<%--            <option value="">현재 남은 감정으로 추천받기</option>--%>
<%--        </select>--%>
<%--    </div>--%>


<section id="music" aria-labelledby="music-heading" data-api="${pageContext.request.contextPath}/api/music">
    <div class="music-intro">
        <h2 id="music-heading">내 마음을<br><span class="music-heading-row">지워가며 발견하다.</span></h2>
        <p class="music-help" id="music-help">원하지 않는 감정이나 장르를 눌러 빼고, 다시 누르면 그 항목만 추가돼요.</p>
        <a class="music-library-card" href="${pageContext.request.contextPath}/plUser-c">
            <span class="music-library-record" aria-hidden="true"></span>
            <span class="music-library-copy">
                <strong>내 플레이리스트</strong>
                <span class="music-library-action">보러 가기 <span aria-hidden="true">↗</span></span>
            </span>
        </a>
    </div>
    <div class="music-controls">
        <div class="music-filters" aria-describedby="music-help">
            <fieldset>
                <p class="music-filter-step">01 / EMOTION</p>
                <legend class="music-filter-title">어떤 감정을 빼고 싶나요?</legend>
                <div class="music-mood-groups">
                    <section class="music-mood-group" data-mood-group="joy" aria-labelledby="mood-label-joy">
                        <div class="music-mood-group-heading">
                            <h3 id="mood-label-joy">기쁨</h3>
                            <button type="button" class="music-mood-group-toggle" aria-controls="mood-tags-joy" aria-label="기쁨 감정 전체 빼기">전체 빼기</button>
                        </div>
                        <div class="music-chips" id="mood-tags-joy">
                            <button type="button" aria-pressed="true" data-mood="relaxed" data-tag="chill">편안해요</button>
                            <button type="button" aria-pressed="true" data-mood="good-mood" data-tag="happy">기분이 좋아요</button>
                            <button type="button" aria-pressed="true" data-mood="satisfaction" data-tag="happy">만족</button>
                            <button type="button" aria-pressed="true" data-mood="peacefulness" data-tag="calm">평온</button>
                            <button type="button" aria-pressed="true" data-mood="joy" data-tag="upbeat">즐거움</button>
                            <button type="button" aria-pressed="true" data-mood="cheerfulness" data-tag="fun">유쾌함</button>
                            <button type="button" aria-pressed="true" data-mood="happiness" data-tag="happy">행복</button>
                            <button type="button" aria-pressed="true" data-mood="gratitude" data-tag="happy">감사</button>
                        </div>
                    </section>
                    <section class="music-mood-group" data-mood-group="sadness" aria-labelledby="mood-label-sadness">
                        <div class="music-mood-group-heading">
                            <h3 id="mood-label-sadness">슬픔</h3>
                            <button type="button" class="music-mood-group-toggle" aria-controls="mood-tags-sadness" aria-label="슬픔 감정 전체 빼기">전체 빼기</button>
                        </div>
                        <div class="music-chips" id="mood-tags-sadness">
                            <button type="button" aria-pressed="true" data-mood="feeling-down" data-tag="sad">우울해요</button>
                            <button type="button" aria-pressed="true" data-mood="nostalgia" data-tag="nostalgia">추억</button>
                            <button type="button" aria-pressed="true" data-mood="disappointment" data-tag="melancholy">아쉬움</button>
                            <button type="button" aria-pressed="true" data-mood="hurt-feelings" data-tag="sad">서운함</button>
                            <button type="button" aria-pressed="true" data-mood="emptiness" data-tag="melancholy">허전함</button>
                            <button type="button" aria-pressed="true" data-mood="forlornness" data-tag="melancholy">쓸쓸함</button>
                            <button type="button" aria-pressed="true" data-mood="sorrow" data-tag="sad">비애</button>
                            <button type="button" aria-pressed="true" data-mood="tears" data-tag="sad">눈물</button>
                            <button type="button" aria-pressed="true" data-mood="loneliness" data-tag="loneliness">외로움</button>
                            <button type="button" aria-pressed="true" data-mood="discouragement" data-tag="sad">낙담</button>
                            <button type="button" aria-pressed="true" data-mood="despair" data-tag="dark">절망</button>
                            <button type="button" aria-pressed="true" data-mood="helplessness" data-tag="melancholy">무력함</button>
                            <button type="button" aria-pressed="true" data-mood="regret" data-tag="melancholy">후회</button>
                            <button type="button" aria-pressed="true" data-mood="sense-of-loss" data-tag="sad">상실감</button>
                            <button type="button" aria-pressed="true" data-mood="resignation" data-tag="melancholy">체념</button>
                        </div>
                    </section>
                    <section class="music-mood-group" data-mood-group="anger" aria-labelledby="mood-label-anger">
                        <div class="music-mood-group-heading">
                            <h3 id="mood-label-anger">분노</h3>
                            <button type="button" class="music-mood-group-toggle" aria-controls="mood-tags-anger" aria-label="분노 감정 전체 빼기">전체 빼기</button>
                        </div>
                        <div class="music-chips" id="mood-tags-anger">
                            <button type="button" aria-pressed="true" data-mood="indignation" data-tag="angry">원통함</button>
                            <button type="button" aria-pressed="true" data-mood="annoyance" data-tag="angry">짜증</button>
                            <button type="button" aria-pressed="true" data-mood="displeasure" data-tag="angry">불쾌</button>
                            <button type="button" aria-pressed="true" data-mood="anger" data-tag="angry">화남</button>
                            <button type="button" aria-pressed="true" data-mood="disapproval" data-tag="angry">못마땅함</button>
                            <button type="button" aria-pressed="true" data-mood="disgust" data-tag="aggressive">혐오감</button>
                            <button type="button" aria-pressed="true" data-mood="mockery" data-tag="aggressive">조롱</button>
                            <button type="button" aria-pressed="true" data-mood="sense-of-superiority" data-tag="energetic">우월감</button>
                            <button type="button" aria-pressed="true" data-mood="jealousy" data-tag="angry">질투</button>
                            <button type="button" aria-pressed="true" data-mood="resentment" data-tag="angry">원망</button>
                        </div>
                    </section>
                    <section class="music-mood-group" data-mood-group="fear" aria-labelledby="mood-label-fear">
                        <div class="music-mood-group-heading">
                            <h3 id="mood-label-fear">공포</h3>
                            <button type="button" class="music-mood-group-toggle" aria-controls="mood-tags-fear" aria-label="공포 감정 전체 빼기">전체 빼기</button>
                        </div>
                        <div class="music-chips" id="mood-tags-fear">
                            <button type="button" aria-pressed="true" data-mood="worry" data-tag="anxiety">걱정</button>
                            <button type="button" aria-pressed="true" data-mood="restlessness" data-tag="anxiety">초조</button>
                            <button type="button" aria-pressed="true" data-mood="concern" data-tag="anxiety">우려</button>
                            <button type="button" aria-pressed="true" data-mood="hesitation" data-tag="anxiety">망설임</button>
                            <button type="button" aria-pressed="true" data-mood="tension" data-tag="nervous">긴장</button>
                            <button type="button" aria-pressed="true" data-mood="anxiety" data-tag="anxiety">불안</button>
                            <button type="button" aria-pressed="true" data-mood="fear" data-tag="terror">무서움</button>
                            <button type="button" aria-pressed="true" data-mood="feeling-threatened" data-tag="dark">위협감</button>
                            <button type="button" aria-pressed="true" data-mood="shivers" data-tag="eerie">전율</button>
                            <button type="button" aria-pressed="true" data-mood="panic" data-tag="anxiety">패닉</button>
                            <button type="button" aria-pressed="true" data-mood="shock" data-tag="horror">경악</button>
                        </div>
                    </section>
                    <section class="music-mood-group" data-mood-group="love" aria-labelledby="mood-label-love">
                        <div class="music-mood-group-heading">
                            <h3 id="mood-label-love">사랑</h3>
                            <button type="button" class="music-mood-group-toggle" aria-controls="mood-tags-love" aria-label="사랑 감정 전체 빼기">전체 빼기</button>
                        </div>
                        <div class="music-chips" id="mood-tags-love">
                            <button type="button" aria-pressed="true" data-mood="excitement" data-tag="romantic">설렘</button>
                            <button type="button" aria-pressed="true" data-mood="longing" data-tag="nostalgia">그리움</button>
                            <button type="button" aria-pressed="true" data-mood="lingering-attachment" data-tag="melancholy">미련</button>
                            <button type="button" aria-pressed="true" data-mood="admiration" data-tag="romantic">동경</button>
                            <button type="button" aria-pressed="true" data-mood="shyness" data-tag="romantic">수줍음</button>
                            <button type="button" aria-pressed="true" data-mood="affection" data-tag="love">애정</button>
                            <button type="button" aria-pressed="true" data-mood="tenderness" data-tag="romantic">애틋함</button>
                            <button type="button" aria-pressed="true" data-mood="unrequited-love" data-tag="sad">짝사랑</button>
                            <button type="button" aria-pressed="true" data-mood="love" data-tag="love">사랑</button>
                        </div>
                    </section>
                </div>

            </fieldset>
            <fieldset>
                <p class="music-filter-step">02 / GENRE</p>
                <legend class="music-filter-title">어떤 장르가 좋나요?</legend>
                <div class="music-chips music-genres">
                    <button type="button" aria-pressed="true" data-genre="pop">팝송</button>
                    <button type="button" aria-pressed="true" data-genre="jpop">J-pop</button>
                    <button type="button" aria-pressed="true" data-genre="kpop">K-pop</button>
                    <button type="button" aria-pressed="true" data-genre="hiphop">힙합</button>
                    <button type="button" aria-pressed="true" data-genre="ballad">발라드</button>
                </div>
            </fieldset>
        </div>

        <div class="music-actions">
            <button type="button" id="recommend-playlists">플리 추천받기 ↗</button>
            <button type="button" id="toggle-target-mood"
                    aria-controls="target-mood-panel" aria-expanded="false">
                바꾸고 싶은 감정
            </button>
            <button type="button" id="reset-music-filters">처음부터</button>

        </div>

        <div id="target-mood-panel" hidden>
            <label for="target-mood">어떤 기분이 되고 싶나요?</label>
            <select id="target-mood">
                <option value="">목표 감정을 선택해 주세요</option>
            </select>
            <button type="button" id="recommend-target-mood">이 감정으로 추천받기</button>
        </div>
        <p id="music-filter-status" role="status"></p>
    </div>

    <div class="music-results">
        <p id="playlist-status" role="status"></p>
        <ul id="music-playlists" aria-label="추천 플레이리스트"></ul>
        <section id="music-playlist-detail" hidden aria-labelledby="music-detail-title">
            <button id="music-back-to-playlists" type="button">← 전체 플레이리스트</button>
            <div class="music-detail-layout">
                <div class="music-selected-column">
                    <div class="music-selected-stage">
                        <div id="music-selected-cover"></div>
                        <iframe id="music-player" title="YouTube 음악 플레이어"
                                width="480" height="270" allowfullscreen
                                referrerpolicy="strict-origin-when-cross-origin" hidden></iframe>
                    </div>
                    <div id="music-selected-playlist"></div>
                </div>
                <div class="music-detail-tracks">
                    <div class="music-track-heading">
                        <h2 id="music-detail-title">수록곡</h2>
                        <button type="button" id="add-all-tracks" class="music-add-button" aria-label="수록곡 전체를 내 플레이리스트에 추가">+</button>
                    </div>
                    <div class="my-playlist-select-box">
                        <label for="my-playlist-select">저장할 내 플레이리스트</label>
                        <select id="my-playlist-select">
                            <c:choose>
                                <c:when test="${empty sessionScope.loginUser}">
                                    <option value="">로그인 후 이용할 수 있어요</option>
                                </c:when>
                                <c:when test="${empty playLists}">
                                    <option value="">먼저 플레이리스트를 만들어 주세요</option>
                                </c:when>
                                <c:otherwise>
                                    <c:forEach items="${playLists}" var="p">
                                        <option value="${p.p_id}">${p.p_name}</option>
                                    </c:forEach>
                                </c:otherwise>
                            </c:choose>
                        </select>
                    </div>
                    <p id="music-status" role="status"></p>
                    <ol id="music-tracks"></ol>
                </div>
            </div>
        </section>
    </div>
    <p id="music-playlist-query" hidden></p>
</section>
