package com.yj.secondproject.playlist;

import com.yj.secondproject.users.UserDTO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/plUpdate-c")
public class PlayListUpdateC extends HttpServlet {

    /**
     * 수정 화면(playListUpdate.jsp)으로 이동하며 기존 플레이리스트 정보를 미리 채운다.
     */
    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        // 비로그인 상태면 로그인 페이지로 이동
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        // 수정할 플레이리스트 1건 조회 후 본인 소유 여부 확인
        PlayListDAO.selOnePlayList(request);
        PlayListDTO pl = (PlayListDTO) request.getAttribute("pl");
        if (pl == null || pl.getU_id() != loginUser.getU_id()) {
            response.sendRedirect(request.getContextPath() + "/plUser-c");
            return;
        }

        request.setAttribute("content", "/jsp/playlist/playListUpdate.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    /**
     * 수정 폼에서 전송된 내용으로 DB를 업데이트한 뒤 내 플리 목록으로 돌아간다.
     */
    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        // 비로그인 상태면 로그인 페이지로 이동
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        // DB 수정 처리 후 새로고침 중복 전송 방지를 위해 리다이렉트
        PlayListDAO.updatePlayList(request);
        response.sendRedirect(request.getContextPath() + "/plUser-c");
    }
}
