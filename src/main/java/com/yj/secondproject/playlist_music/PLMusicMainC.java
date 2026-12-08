package com.yj.secondproject.playlist_music;

import com.yj.secondproject.playlist.PlayListDAO;
import com.yj.secondproject.users.UserDTO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/plMusicMain-c")
public class PLMusicMainC extends HttpServlet {

    /**
     * 노래 추가/검색 화면(playListAddMusic.jsp)을 연다.
     * 검색어가 없으면 랜덤 10곡, 있으면 검색 결과를 조회한다.
     */
    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        try {
            int pId = Integer.parseInt(request.getParameter("p_id"));
            if (!PlayListDAO.isOwner(pId, loginUser.getU_id())) {
                response.sendRedirect(request.getContextPath() + "/plUser-c");
                return;
            }
        } catch (NumberFormatException e) {
            response.sendRedirect(request.getContextPath() + "/plUser-c");
            return;
        }

        PLMusicDAO.selTracksForAdd(request);
        request.setAttribute("content", "/jsp/playlist_Music/playListAddMusic.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    /**
     * 선택한 노래(track_key)를 내 플레이리스트(p_id)에 저장한 뒤 상세 페이지로 돌아간다.
     */
    @Override
    public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        request.setCharacterEncoding("UTF-8");

        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        PLMusicDAO.addPlayListMusic(request);
        String pId = request.getParameter("p_id");
        response.sendRedirect(request.getContextPath() + "/plDetail-c?p_id=" + pId);
    }
}
