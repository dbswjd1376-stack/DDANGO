package com.yj.secondproject.playlist_like;

import com.yj.secondproject.playlist.PlayListDAO;
import com.yj.secondproject.users.UserDTO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/plUserLike-c")
public class PlayListUserLikeC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        // 로그인 확인
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }
        // 좋아요 누른 플리 목록 조회
        PlayListDAO.selLikedPlayList(request, loginUser.getU_id());
        request.setAttribute("content", "/jsp/playlist/playListLiked.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

    }
}
