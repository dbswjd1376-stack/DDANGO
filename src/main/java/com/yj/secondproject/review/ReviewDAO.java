
package com.yj.secondproject.review;

import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class ReviewDAO {

    // 1. 전체 리뷰 조회 및 페이징
    public static void getAllReview(HttpServletRequest request) {

        SqlSession ss = null;

        try {
            ss = DdangoDB.connect();
            // 전체 리뷰 가져오기
            List<ReviewDTO> reviews = ss.selectList("ddango.getAllReview");

            // 현재 페이지 번호
            int page = 1;

            if (request.getParameter("page") != null) {
                try {
                    page = Integer.parseInt(request.getParameter("page"));
                } catch (NumberFormatException e) {
                    page = 1;
                }
            }

            // 한 페이지에 보여줄 리뷰 개수
            int pageSize = 5;

            // 전체 리뷰 개수
            int totalCount = reviews.size();

            // 전체 페이지 개수
            int totalPage = (totalCount + pageSize - 1) / pageSize;

            if (totalPage == 0) {
                totalPage = 1;
            }

            // 페이지 번호 범위 제한
            if (page < 1) {
                page = 1;
            }

            if (page > totalPage) {
                page = totalPage;
            }

            // 시작 위치와 끝 위치
            int start = (page - 1) * pageSize;
            int end = Math.min(start + pageSize, totalCount);

            // 해당 페이지에 보여줄 리뷰만 가져오기
            List<ReviewDTO> pageReviews = reviews.subList(start, end);

            // JSP에 데이터 전달
            request.setAttribute("reviews", pageReviews);
            request.setAttribute("currentPage", page);
            request.setAttribute("totalPage", totalPage);
            request.setAttribute("totalCount", totalCount);

        } catch (Exception e) {

            e.printStackTrace();
            request.setAttribute("reviewError", "리뷰 조회에 실패했습니다.");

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

    // 4. 리뷰 삭제
    public static void deleteReview(HttpServletRequest request) {

        SqlSession ss = null;

        try {

            // 삭제할 리뷰 번호
            int r_id = Integer.parseInt(request.getParameter("r_id"));

            // 로그인 회원 정보
            UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");

            int u_id = loginUser.getU_id();

            // MyBatis에 전달할 데이터
            Map<String, Object> review = new HashMap<>();

            review.put("r_id", r_id);
            review.put("u_id", u_id);

            // DB 연결
            ss = DdangoDB.connect();

            // 리뷰 삭제
            if (ss.delete("ddango.deleteReview", review) == 1) {
                ss.commit();
                request.setAttribute("reviewDeleteResult", "success");
                System.out.println("리뷰 삭제 성공");

            } else {
                request.setAttribute("reviewDeleteResult", "notFound");
            }
        } catch (Exception e) {
            e.printStackTrace();
            request.setAttribute("reviewDeleteResult", "fail");
        } finally {
            if (ss != null) {
                ss.close();
            }
        }
    }

    // 5. 리뷰 수정
    public static void updateReview(HttpServletRequest request) {

        SqlSession ss = null;

        try {

            ss = DdangoDB.connect();

            int r_id = Integer.parseInt(request.getParameter("r_id"));
            String r_title = request.getParameter("r_title");
            String r_content = request.getParameter("r_content");

            UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");

            if (r_title == null || r_title.trim().isEmpty()
                    || r_content == null || r_content.trim().isEmpty()) {
                return;
            }

            Map<String, Object> review = new HashMap<>();

            review.put("r_id", r_id);
            review.put("u_id", loginUser.getU_id());
            review.put("r_title", r_title);
            review.put("r_content", r_content);

            if (ss.update("ddango.updateReview", review) == 1) {
                ss.commit();
                System.out.println("리뷰 수정 성공");

            } else {
                System.out.println("리뷰 수정 실패");
            }

        } catch (Exception e) {
            e.printStackTrace();

        } finally {
            if (ss != null) {
                ss.close();
            }

        }
    }





}
