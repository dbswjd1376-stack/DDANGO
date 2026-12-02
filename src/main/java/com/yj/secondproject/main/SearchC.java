package com.yj.secondproject.main;

import java.io.IOException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import com.yj.secondproject.playlist.PlayListDAO;

@WebServlet("/api/search")
public class SearchC extends HttpServlet {

	@Override
	public void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		System.out.println("api called..");
		response.setContentType("application/json; charset=utf-8");
		response.getWriter().print(PlayListDAO.searchMusic(request));

	}

	public void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {

	}
}
