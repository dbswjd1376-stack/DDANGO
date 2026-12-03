package com.yj.secondproject.playlist_music;

import com.yj.secondproject.users.UserDTO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/plMusicDel-c")
public class PLMusicDelC extends HttpServlet {

    /**
     * 플레이리스트에서 수록곡 1건을 삭제한 뒤 상세 페이지로 돌아간다.
     */
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        PLMusicDAO.delPlayListMusic(request);
        String pId = request.getParameter("p_id");
        response.sendRedirect(request.getContextPath() + "/plDetail-c?p_id=" + pId);
    }
}
