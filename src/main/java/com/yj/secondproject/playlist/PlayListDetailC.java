package com.yj.secondproject.playlist;

import com.yj.secondproject.playlist_music.PLMusicDAO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/plDetail-c")
public class PlayListDetailC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        // 선택한 플레이리스트 1건과 수록곡 목록을 함께 조회 후 상세 페이지로 이동
        PlayListDAO.selOnePlayList(request);
        PLMusicDAO.selPlayListMusics(request);
        request.setAttribute("content", "/jsp/playlist/playListDetail.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

    }
}
