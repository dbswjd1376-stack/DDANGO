package com.yj.secondproject.playlist_music;

import com.yj.secondproject.playlist.PlayListDAO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/plMusicMain-c")
public class PLMusicMainC extends HttpServlet {

    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // 선택한 플레이리스트의 내용 조회
//        PlayListDAO.selMyPlayList(request, );


        request.setAttribute("content", "/jsp/main/home.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

    }
}
