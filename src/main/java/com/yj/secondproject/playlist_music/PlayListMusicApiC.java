package com.yj.secondproject.playlist_music;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.playlist.PlayListDTO;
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

        // 2. JSON 본문 읽기
        StringBuilder sb = new StringBuilder();
        try (BufferedReader reader = request.getReader()) {
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }
        }
        JsonObject body = new Gson().fromJson(sb.toString(), JsonObject.class);
        int playlistId = body.get("playlistId").getAsInt();

        // 3. 본인 플리 소유권 확인 후 1곡(trackKey) 또는 전체(trackKeys) 저장
        try (SqlSession ss = DdangoDB.connect()) {
            PlayListDTO pl = ss.selectOne("ddango_pl.selectOnePlayList", playlistId);
            if (pl == null || pl.getU_id() != loginUser.getU_id()) {
                response.sendError(403, "본인의 플레이리스트에만 추가할 수 있습니다.");
                return;
            }

            if (body.has("trackKeys") && body.get("trackKeys").isJsonArray()) {
                // 수록곡 전체 추가 (배열)
                JsonArray trackKeys = body.getAsJsonArray("trackKeys");
                for (JsonElement elem : trackKeys) {
                    if (elem.isJsonNull()) continue;
                    String key = elem.getAsString();
                    if (key == null || key.trim().isEmpty()) continue;

                    PLMusicDTO dto = new PLMusicDTO();
                    dto.setP_id(playlistId);
                    dto.setTrack_key(key);
                    ss.insert("ddango_plm.insertPlayListMusic", dto);
                }
            } else if (body.has("trackKey") && !body.get("trackKey").isJsonNull()) {
                // 1곡 추가
                PLMusicDTO dto = new PLMusicDTO();
                dto.setP_id(playlistId);
                dto.setTrack_key(body.get("trackKey").getAsString());
                ss.insert("ddango_plm.insertPlayListMusic", dto);
            } else {
                response.sendError(400, "추가할 곡 정보가 없습니다.");
                return;
            }

            ss.commit();
        }

        response.getWriter().write("{\"ok\": true}");
    }
}
