package com.yj.secondproject.review;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;
import java.util.UUID;

@WebServlet("/reviewAdd")
public class ReviewAddC extends HttpServlet {

    // 1. 리뷰 작성 페이지 이동
    @Override
    public void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        HttpSession session = request.getSession();

        // 로그인 검사
        if (session.getAttribute("loginUser") == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        // 토큰 생성
        if (session.getAttribute("reviewToken") == null) {
            session.setAttribute("reviewToken", UUID.randomUUID().toString());
        }

        // 어디로? -> 리뷰 작성 페이지
        request.setAttribute("content", "/jsp/review/reviewAdd.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }


    public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");
        HttpSession session = request.getSession();

        // 로그인 검사
        if (session.getAttribute("loginUser") == null) {
            response.sendRedirect(request.getContextPath() + "/login");
            return;
        }

        // 토큰 검사
        String sessionToken = (String) session.getAttribute("reviewToken");
        String token = request.getParameter("token");

        if (sessionToken == null || !sessionToken.equals(token)) {
            response.sendError(403);
            return;
        }

        // 리뷰 등록하는 일
        ReviewDAO.addReview(request);
        String result = (String) request.getAttribute("reviewAddResult");

        // 등록 성공
        if ("success".equals(result)) {
            response.sendRedirect(request.getContextPath() + "/review");
            return;
        }

        // 등록 실패
        String message = "리뷰 등록에 실패했습니다.";

        if ("empty".equals(result)) {
            message = "제목과 내용을 모두 입력해 주세요.";
        } else if ("length".equals(result)) {
            message = "제목은 100자, 내용은 1000자까지 입력할 수 있습니다.";
        }

        request.setAttribute("reviewMessage", message);

        // 어디로? -> 리뷰 작성 페이지 다시 출력
        request.setAttribute("content", "/jsp/review/reviewAdd.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }
}