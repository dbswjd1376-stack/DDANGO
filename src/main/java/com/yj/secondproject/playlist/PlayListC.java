package com.yj.secondproject.playlist;

import com.yj.secondproject.playlist_music.PLMusicDAO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/pl-c")
public class PlayListC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        String no = request.getParameter("no");

        if (no != null && !no.isEmpty()) {
            // 메인/전체 목록에서 플리 클릭 시 읽기 전용 상세 화면으로 이동
            PlayListDAO.selOnePlayList(request);
            PLMusicDAO.selPlayListMusics(request);
            PlayListDAO.selPlayListLikeInfo(request);
            request.setAttribute("canEdit", false);
            request.setAttribute("content", "/jsp/playlist/playListDetail.jsp");
        } else {
            // no가 없으면 전체 플레이리스트 목록 조회
            PlayListDAO.selAllPlayList(request);
            request.setAttribute("content", "/jsp/playlist/playListMain.jsp");
        }

        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

    }
}
