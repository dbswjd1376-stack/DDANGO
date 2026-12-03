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

// /ai/chapter-mood?title=날개 로 접속하면 실행
@WebServlet("/ai/chapter-mood")
public class ChapterMoodC extends HttpServlet {

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException, ServletException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        String title = request.getParameter("title");
        if (title == null || title.trim().isEmpty()) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);   // 400
            response.getWriter().print("{\"error\":\"제목을 입력하세요.\"}");
            return;
        }

        try {
            List<ChapterMoodDTO> list = new OllalaDAO().extractByChapters(title);

            //AI 분석 결과를 DB에 저장 
            BookDAO.saveChapterMoods(list);


            // 챕터 정보가 없는 책
            if (list.isEmpty()) {
                response.setStatus(HttpServletResponse.SC_NOT_FOUND);   // 404
                response.getWriter().print("{\"error\":\"챕터 정보가 없는 책입니다.\"}");
                return;
            }

            // [{bc_id, bc_number, bc_title, moods:[{kor,eng}, ...]}, ...] 형태로 변환
            JsonArray arr = new JsonArray();
            for (ChapterMoodDTO c : list) {
                JsonObject o = new JsonObject();
                o.addProperty("bc_id", c.getBc_id());
                o.addProperty("bc_number", c.getBc_number());
                o.addProperty("bc_title", c.getBc_title());

                JsonArray moodArr = new JsonArray();
                for (MoodDTO m : c.getMoods()) {
                    JsonObject mo = new JsonObject();
                    mo.addProperty("kor", m.getM_name_kor());
                    mo.addProperty("eng", m.getM_name_eng());
                    moodArr.add(mo);
                }
                o.add("moods", moodArr);
                arr.add(o);
            }
            response.getWriter().print(arr.toString());

        } catch (Exception e) {
            e.printStackTrace();
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);   // 500
            response.getWriter().print("{\"error\":\"챕터별 감정 분석에 실패했습니다.\"}");
        }
    }
}