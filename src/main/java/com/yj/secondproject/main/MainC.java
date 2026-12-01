package com.yj.secondproject.main;

import com.yj.secondproject.playlist.PlayListDAO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/main")
public class MainC extends HttpServlet {

    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        // 01 / EDITOR'S PICK(u_id = 2)과 02 / FROM OUR PEOPLE(u_id != 2 랜덤) 조회
        PlayListDAO.selEditorPlayList(request, 2);
        PlayListDAO.selRandomPlayList(request, 2);
        PlayListDAO.selAIPlayList(request);
        request.setAttribute("content", "/jsp/main/home.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }

    public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

    }
}
