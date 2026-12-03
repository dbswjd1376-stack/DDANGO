
package com.yj.secondproject.book;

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


        // 어디로?
        request.setAttribute("content", "/jsp/book/bookSearch.jsp");
        request.getRequestDispatcher("/jsp/main/index.jsp").forward(request, response);
    }
}
