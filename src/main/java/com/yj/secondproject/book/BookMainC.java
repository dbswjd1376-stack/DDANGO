
package com.yj.secondproject.book;

import com.yj.secondproject.playlist.PlayListDAO;
import com.yj.secondproject.users.UserDTO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/book-main")
public class BookMainC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response)
            throws IOException, ServletException {


        // 현재 세션에 있는 유저의 아이디 확인 및 플레이리스트 목록 조회

        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser != null) {
            PlayListDAO.selMyPlayList(request,loginUser.getU_id());
        }
        // 보낼 위치
        request.setAttribute("content", "/jsp/book/bookSearch.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);

    }
}
