package com.yj.secondproject.review;

import com.yj.secondproject.users.UserDTO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/reviewUpdate")
public class ReviewUpdateC extends HttpServlet {

    // 리뷰 수정 페이지 이동
    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

        // 리뷰 상세조회 일 먼저
        ReviewDAO.getReviewDetail(request);

        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        ReviewDTO review = (ReviewDTO) request.getAttribute("review");

        // 본인이 작성한 리뷰인지 확인
        if (loginUser == null || review == null || loginUser.getU_id() != review.getU_id()) {
            response.sendRedirect("/review");
            return;
        }

        // 으디로?
        request.setAttribute("content", "/jsp/review/reviewUpdate.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);

    }

    // 리뷰 수정
    public void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

        request.setCharacterEncoding("UTF-8");

        if (request.getSession().getAttribute("loginUser") == null) {
            response.sendRedirect("/login");
            return;
        }

        // 리뷰 수정하는 일
        ReviewDAO.updateReview(request);

        // 어디?
        response.sendRedirect("/review");

    }
}