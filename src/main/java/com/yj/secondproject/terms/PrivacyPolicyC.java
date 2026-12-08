package com.yj.secondproject.terms;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@WebServlet("/privacy-policy")
public class PrivacyPolicyC extends HttpServlet {

    public void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {

        request.setAttribute("content", "/jsp/terms/privacy-policy.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);

    }

}