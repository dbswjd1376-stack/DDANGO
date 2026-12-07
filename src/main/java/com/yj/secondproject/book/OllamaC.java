
package com.yj.secondproject.book;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;

@WebServlet("/ai/mood")
public class OllamaC extends HttpServlet {


    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException, ServletException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        String title = request.getParameter("title");

        OllalaDAO dao = new OllalaDAO();

        try {
            String fileName = dao.findFileName(title);

            List<List<MoodDTO>> recommendations;

            if (fileName != null) {

                // DB에 등록된 도서: 기존 resources 파일 분석
                recommendations = dao.extractRecommendations(fileName);

            } else {

                // DB에 없는 도서: 외부 API 소개글 분석
                String description = request.getParameter("description");
                String quote = request.getParameter("quote");

                if (description == null || description.trim().isEmpty()) {
                    response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                    response.getWriter().print(
                            "{\"error\":\"도서 소개글이 없습니다.\"}"
                    );
                    return;
                }

                // 소개글을 기본 분석 자료로 사용
                String analysisText = description.trim();

                // 문구를 입력한 경우에만 소개글에 추가
                if (quote != null && !quote.trim().isEmpty()) {
                    analysisText += "\n\n사용자가 마음에 남은 문구:\n"
                            + quote.trim();
                }

                // 소개글 + 선택 문구를 AI에 전달
                recommendations =
                        dao.extractRecommendationsFromText(analysisText);
            }

            // JSON 배열 만들기
            JsonArray recommendationArray = new JsonArray();

            for (List<MoodDTO> moods : recommendations) {

                JsonObject recommendation = new JsonObject();
                JsonArray moodArray = new JsonArray();

                for (MoodDTO m : moods) {

                    JsonObject mood = new JsonObject();

                    mood.addProperty("kor", m.getM_name_kor());
                    mood.addProperty("eng", m.getM_name_eng());

                    moodArray.add(mood);
                }

                recommendation.add("moods", moodArray);
                recommendationArray.add(recommendation);
            }

            JsonObject result = new JsonObject();
            result.add("recommendations", recommendationArray);

            response.getWriter().print(result.toString());

        } catch (Exception e) {
            e.printStackTrace();

            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().print(
                    "{\"error\":\"감정 분석에 실패했습니다.\"}"
            );
        }
    }}
