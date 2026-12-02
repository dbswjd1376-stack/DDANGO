
package com.yj.secondproject.review;

import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.List;

public class ReviewDAO {

    // 1. 전체 조회
    public static void getAllReview(HttpServletRequest request) {

        SqlSession ss = null;

        try {

            ss = DdangoDB.connect();
            List<ReviewDTO> reviews = ss.selectList("ddango.getAllReview");
            request.setAttribute("reviews", reviews);
            System.out.println("리뷰 전체 조회 성공");

        } catch (Exception e) {
            e.printStackTrace();
            request.setAttribute("reviewError", "리뷰 조회 실패");

        } finally {
            if (ss != null) {
                ss.close();
            }
        }
    }

}
