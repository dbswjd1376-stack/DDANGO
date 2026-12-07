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
        // 내 플리에서 들어온 상세 페이지이므로 본인 플리일 때 수정/추가/삭제 허용
        PlayListDAO.selOnePlayList(request);
        PLMusicDAO.selPlayListMusics(request);
        PlayListDAO.selPlayListLikeInfo(request);
        request.setAttribute("canEdit", true);
        request.setAttribute("content", "/jsp/playlist/playListDetail.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

    }
}
