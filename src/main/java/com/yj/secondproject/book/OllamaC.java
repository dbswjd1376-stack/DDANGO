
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

        String fileName = dao.findFileName(title);

        if (fileName == null) {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            response.getWriter().print("{\"error\":\"등록되지 않은 책입니다.\"}");
            return;
        }

        try {
            // 추천 감정 조합 3개 가져오기
            List<List<MoodDTO>> recommendations =
                    dao.extractRecommendations(fileName);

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
    }
}
