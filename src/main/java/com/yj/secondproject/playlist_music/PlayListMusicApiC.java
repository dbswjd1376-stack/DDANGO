package com.yj.secondproject.playlist_music;

import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.playlist.PlayListDAO;
import com.yj.secondproject.playlist.PlayListDTO;
import com.yj.secondproject.users.UserDAO;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.BufferedReader;
import java.io.IOException;

@WebServlet("/plMApi-c")
public class PlayListMusicApiC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
    request.setCharacterEncoding("UTF-8");
    response.setContentType("application/json;charset=UTF-8");

    // 1. 로그인 체크
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendError(401, "로그인이 필요합니다.");
            return;
        }

    // 2. json

    StringBuilder sb = new StringBuilder();
        try(BufferedReader reader = request.getReader()) {
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }
        }
        JsonObject body = new Gson().fromJson(sb.toString(), JsonObject.class);
        int playlistID = body.get("playlistId").getAsInt();
        String trackKey = body.get("trackKey").getAsString();

        // 3. 플리확인 후 playlist_music에 저장
        try(SqlSession ss = DdangoDB.connect()) {
            PlayListDTO pl = ss.selectOne("ddango_pl.selectOnePlayList", playlistID);
            if (pl == null || pl.getU_id() != loginUser.getU_id()) {
                response.sendError(403, "본인의 플레이리스트에만 추가할 수 있습니다.");
                return;
            }

            PLMusicDTO dto = new PLMusicDTO();
            dto.setP_id(playlistID);
            dto.setTrack_key(trackKey);

            ss.insert("ddango_plm.insertPlayListMusic", dto);
            ss.commit();

        }

        response.getWriter().write("{\"ok\": true}");
        
    }
}
