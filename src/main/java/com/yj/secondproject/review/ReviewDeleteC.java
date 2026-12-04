package com.yj.secondproject.review;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;

@WebServlet("/reviewDelete")
public class ReviewDeleteC extends HttpServlet {

    @Override
    public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        HttpSession session = request.getSession();

        // 비로그인 사용자 접근 제한
        if (session.getAttribute("loginUser") == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        // 리뷰 삭제
        ReviewDAO.deleteReview(request);

        // 삭제 결과 확인
        String result = (String) request.getAttribute("reviewDeleteResult");

        // 삭제 성공
        if ("success".equals(result)) {
            response.sendRedirect(request.getContextPath() + "/review");
            return;
        }

    }
}