
package com.yj.secondproject.review;

import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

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

    // 2. 리뷰 등록
    public static void addReview(HttpServletRequest request) {

        SqlSession ss = null;

        try {
            // 로그인 회원 정보 가져오기
            UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
            // 작성자 회원번호
            int u_id = loginUser.getU_id();
            // 입력받은 리뷰 제목과 내용
            String r_title = request.getParameter("r_title");
            String r_content = request.getParameter("r_content");

            // 제목 및 내용 입력 여부 검사
            if (r_title == null || r_title.trim().isEmpty() || r_content == null
                    || r_content.trim().isEmpty()) {
                request.setAttribute("reviewAddResult", "empty");
                return;
            }
            // 제목 및 내용 공백 제거
            r_title = r_title.trim();
            r_content = r_content.trim();

            // 제목 및 내용 글자 수 검사
            if (r_title.length() > 100 || r_content.length() > 1000) {
                request.setAttribute("reviewAddResult", "length");
                return;
            }

            // MyBatis에 전달할 데이터
            Map<String, Object> review = new HashMap<>();
            review.put("u_id", u_id);
            review.put("r_title", r_title);
            review.put("r_content", r_content);
            ss = DdangoDB.connect();

            // 리뷰 등록
            if (ss.insert("ddango.addReview", review) == 1) {
                ss.commit();
                request.setAttribute("reviewAddResult", "success");
                System.out.println("리뷰 등록 성공");
            } else {
                request.setAttribute("reviewAddResult", "fail");
            }

        } catch (Exception e) {
            e.printStackTrace();
            request.setAttribute("reviewAddResult", "fail");
        } finally {
            if (ss != null) {
                ss.close();
            }
        }
    }

    // 3. 리뷰 상세 조회
    public static void getReviewDetail(HttpServletRequest request) {

        SqlSession ss = null;

        try {

            // 클릭한 리뷰 번호 가져오기
            int r_id = Integer.parseInt(request.getParameter("r_id"));

            // DB 연결
            ss = DdangoDB.connect();

            // 해당 리뷰 한 개 조회
            ReviewDTO review = ss.selectOne("ddango.getReviewDetail", r_id);

            // 조회한 리뷰 저장
            request.setAttribute("review", review);

        } catch (NumberFormatException e) {

            request.setAttribute("reviewDetailResult", "invalid");

        } catch (Exception e) {

            e.printStackTrace();
            request.setAttribute("reviewDetailResult", "fail");

        } finally {
            if (ss != null) {
                ss.close();
            }

        }
    }



}
