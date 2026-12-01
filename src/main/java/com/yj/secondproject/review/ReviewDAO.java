
package com.yj.secondproject.review;

import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;

public class ReviewDAO {

    // 1. 전체 조회
    public static void getAllReview(HttpServletRequest request) {

        SqlSession ss = null;

        try {
            ss = DdangoDB.connect();

            String loginId = request.getParameter("u_login_id");
            String password = request.getParameter("u_password");
            String nickname = request.getParameter("u_nickname");
            String email = request.getParameter("u_email");

            UserDTO user = new UserDTO(0, loginId, password, nickname, email, null);

            if (ss.insert("ddango.insertUser", user) == 1) {
                System.out.println("회원가입 성공");
                ss.commit();
                request.setAttribute("signupResult", "success");
            }

        } catch (Exception e) {
            e.printStackTrace();
            request.setAttribute("signupResult", "fail");

        } finally {
            if (ss != null) {
                ss.close();
            }
        }
    }


}
