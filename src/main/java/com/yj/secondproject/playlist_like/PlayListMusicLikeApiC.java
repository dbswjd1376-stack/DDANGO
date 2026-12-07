package com.yj.secondproject.playlist_like;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.playlist.PlayListDTO;
import com.yj.secondproject.playlist_music.PLMusicDTO;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.BufferedReader;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@WebServlet("/plLikeApi-c")
public class PlayListMusicLikeApiC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

        request.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");

        // 로그인 체크
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendError(401, "로그인이 필요합니다.");
            return;
        }

        // 2. json에서 playlist id 읽기
        StringBuilder sb = new StringBuilder();
        try  (BufferedReader reader = request.getReader()) {
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }
        }
       JsonObject body = new Gson().fromJson(sb.toString(), JsonObject.class);
        if (body == null || !body.has("playlistId")){
            response.sendError(400, "플레이 리스트 정보가 없습니다.");
            return;
        }
        int playlistId = body.get("playlistId").getAsInt();

        // 3. 토글 처리 (처음 누르면 추가 , 다시 누르면 취소) + 개수 조회
        boolean liked;
        int likeCount;

        try (SqlSession sqlSession = DdangoDB.connect()){
            Map<String, Object> params = new HashMap<>();
            params.put("p_id", playlistId);
            params.put("u_id", loginUser.getU_id());

            int exists = sqlSession.selectOne("ddango_pll.checkPlayListLike", params);
            if (exists > 0) {
                sqlSession.delete("ddango_pll.deletePlayListLike", params);
                liked = false;
            } else {
                sqlSession.insert("ddango_pll.insertPlayListLike", params);
                liked = true;
            }
            sqlSession.commit();

            likeCount = sqlSession.selectOne("ddango_pll.countPlayListLike", playlistId);

            // JSON 응답
            JsonObject result = new JsonObject();
            result.addProperty("liked", liked);
            result.addProperty("likeCount", likeCount);
            response.getWriter().print(result.toString());

        }

    }

}
