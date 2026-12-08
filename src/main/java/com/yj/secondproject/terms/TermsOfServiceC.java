package com.yj.secondproject.terms;

import com.yj.secondproject.review.ReviewDAO;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/terms-of-service")
public class TermsOfServiceC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

        request.setAttribute("content", "/jsp/terms/terms-of-service.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);

    }

}