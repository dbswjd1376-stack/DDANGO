package com.yj.secondproject.review;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/reviewDetail")
public class ReviewDetailC extends HttpServlet {

    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        // 비로그인 사용자 접근 제한
        if (request.getSession().getAttribute("loginUser") == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        // 리뷰 상세 조회하는 일
        ReviewDAO.getReviewDetail(request);

        // 어디로??
        request.setAttribute("content", "/jsp/review/reviewDetail.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }
}