package com.yj.secondproject.review;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/review")
public class ReviewC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

        // 비로그인 사용자 접근 제한
        if (request.getSession().getAttribute("loginUser") == null) {
            response.sendRedirect(request.getContextPath() + "/signup");
            return;
        }

        // 전체 리뷰를 조회하는 일
        ReviewDAO.getAllReview(request);

        // 어디로??
        request.setAttribute("content", "/jsp/review/review.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);

    }

}