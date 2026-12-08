package com.yj.secondproject.playlist;

import com.cloudinary.Cloudinary;
import com.cloudinary.Transformation;
import com.cloudinary.utils.ObjectUtils;
import com.google.gson.Gson;
import com.oreilly.servlet.MultipartRequest;
import com.oreilly.servlet.multipart.DefaultFileRenamePolicy;
import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.http.HttpServletRequest;
import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


public class PlayListDAO {

    /**
     * 전체 플레이리스트 목록을 조회해 request의 "playLists" 속성에 저장한다.
     */
    public static void selAllPlayList(HttpServletRequest request) {

        SqlSession sqlSession = null;

        try {
            sqlSession = DdangoDB.connect();
            List<PlayListDTO> playLists = sqlSession.selectList("ddango_pl.selectAllPlayList");
            request.setAttribute("playLists", playLists);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 로그인한 유저(uId)가 작성한 플레이리스트만 조회해 request의 "playLists" 속성에 저장한다.
     */
    public static void selMyPlayList(HttpServletRequest request, int uId) {

        SqlSession sqlSession = null;

        try {
            sqlSession = DdangoDB.connect();
            List<PlayListDTO> playLists = sqlSession.selectList("ddango_pl.myPlayList", uId);
            request.setAttribute("playLists", playLists);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 수정 화면에 기존 내용을 채우기 위해 p_id(no)로 플레이리스트 1건을 조회해 "pl" 속성에 저장한다.
     */
    public static void selOnePlayList(HttpServletRequest request) {

        SqlSession sqlSession = null;

        try {
            // 수정(no)과 상세조회(p_id) 파라미터를 모두 지원
            String idParam = request.getParameter("no");
            if (idParam == null) {
                idParam = request.getParameter("p_id");
            }
            int no = Integer.parseInt(idParam);
            sqlSession = DdangoDB.connect();
            PlayListDTO pl = sqlSession.selectOne("ddango_pl.selectOnePlayList", no);
            request.setAttribute("pl", pl);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * multipart/form-data 요청으로 전달된 이미지와 플레이리스트 정보를 저장하고 DB에 등록한다.
     */
    public static void addPlayList(HttpServletRequest request) {
        SqlSession sqlSession = null;

        try {
            // 배포 경로(target/.../image/playlist)에 폴더가 없으면 생성
            String savePath = request.getServletContext().getRealPath("/image/playlist");
            File dir = new File(savePath);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            // cos 라이브러리로 파일 업로드 처리 (최대 30MB, 중복 파일명은 자동 번호 부여)
            MultipartRequest mr = new MultipartRequest(
                    request,
                    savePath,
                    1024 * 1024 * 30,
                    "UTF-8",
                    new DefaultFileRenamePolicy()
            );

            // multipart 요청은 request.getParameter()가 null이므로 반드시 mr에서 꺼냄
            String pName = mr.getParameter("pl_name");
            String pDesc = mr.getParameter("pl_desc");

            File file = mr.getFile("pl_img");
            String pImg = (file != null) ? uploadToCloudinary(file) : "";

            // 세션에 저장된 로그인 유저의 u_id를 FK 값으로 사용
            UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
            int uId = loginUser.getU_id();

            PlayListDTO dto = new PlayListDTO(0, pImg, pName, pDesc, null, uId);

            sqlSession = DdangoDB.connect();
            if (sqlSession.insert("ddango_pl.insertPlayList", dto) == 1) {
                sqlSession.commit(); // MyBatis INSERT는 commit 필수
                System.out.println("플레이리스트 등록 성공");
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    public static boolean isOwner(int pId, int uId) {
        try (SqlSession sqlSession = DdangoDB.connect()) {
            PlayListDTO pl = sqlSession.selectOne("ddango_pl.selectOnePlayList", pId);
            return pl != null && pl.getU_id() == uId;
        } catch (Exception e) {
            e.printStackTrace();
            return false;
        }
    }

    public static void delPlayList(HttpServletRequest request) {
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            return;
        }

        // db세팅
        SqlSession sqlSession = null;
        try {
            int no = Integer.parseInt(request.getParameter("no"));
            Map<String, Object> params = new HashMap<>();
            params.put("no", no);
            params.put("u_id", loginUser.getU_id());

            sqlSession = DdangoDB.connect();

            // 본인 플리 수록곡 먼저 삭제
            sqlSession.delete("ddango_plm.deleteAllByPlayListId", params);

            if (sqlSession.delete("ddango_pl.delPlayList", params) == 1) {
                System.out.println("del compleeeeeeeete");
                sqlSession.commit();
            }else {
                sqlSession.rollback();
            }

        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 수정 폼에서 넘어온 데이터와 이미지를 반영해 DB의 플레이리스트 정보를 수정한다.
     */
    public static void updatePlayList(HttpServletRequest request) {
        SqlSession sqlSession = null;

        try {
            // 이미지가 저장될 배포 폴더 경로 확인 및 생성
            String savePath = request.getServletContext().getRealPath("/image/playlist");
            File dir = new File(savePath);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            // multipart 요청이므로 MultipartRequest로 파라미터와 파일을 함께 받음
            MultipartRequest mr = new MultipartRequest(
                    request,
                    savePath,
                    1024 * 1024 * 30,
                    "UTF-8",
                    new DefaultFileRenamePolicy()
            );

            int pId = Integer.parseInt(mr.getParameter("no"));
            String pName = mr.getParameter("pl_name");
            String pDesc = mr.getParameter("pl_desc");
            String oldImg = mr.getParameter("old_img");
            File file = mr.getFile("pl_img");

            // 세션에서 로그인한 본인 u_id를 꺼내고 DB에서 본인 글인지 먼저 확인
            UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
            if (loginUser == null) {
                if (file != null && file.exists()) file.delete();
                return;
            }
            int uId = loginUser.getU_id();

            sqlSession = DdangoDB.connect();
            PlayListDTO existing = sqlSession.selectOne("ddango_pl.selectOnePlayList", pId);
            if (existing == null || existing.getU_id() != uId) {
                if (file != null && file.exists()) file.delete();
                return;
            }

            // 소유권 확인 후에만 Cloudinary에 업로드 (새 이미지가 없으면 기존 이미지 경로 유지)
            String pImg = (file != null)
                    ? uploadToCloudinary(file)
                    : (oldImg != null ? oldImg : "");

            PlayListDTO dto = new PlayListDTO(pId, pImg, pName, pDesc, null, uId);

            if (sqlSession.update("ddango_pl.updatePlayList", dto) == 1) {
                sqlSession.commit(); // MyBatis UPDATE는 commit 필수
                System.out.println("플레이리스트 수정 성공");
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    private static String uploadToCloudinary(File file) throws IOException {
        // 1. Tomcat 환경변수에서 키 3개 읽어오기
        try {
            Cloudinary cloudinary = new Cloudinary(ObjectUtils.asMap(
                    "cloud_name", System.getenv("CLOUDINARY_CLOUD_NAME"),
                    "api_key", System.getenv("CLOUDINARY_API_KEY"),
                    "api_secret", System.getenv("CLOUDINARY_API_SECRET")
            ));

            // 2. 이미지 규격화
            Map uploadResult = cloudinary.uploader().upload(file, ObjectUtils.asMap(
                    "folder", "ddango/playlist",
                    "transformation", new Transformation()
                            .width(500).height(500).crop("fill").gravity("auto").quality("auto")
            ));

            // 3. url 올리기
            return (String) uploadResult.get("secure_url");
        }
            // 4. 임시파일 삭제
        finally {
            if (file != null && file.exists()) {
                file.delete();
            }
        }
    }
    /**
     * 01 / EDITOR'S PICK: 특정 u_id(에디터)가 올린 최신 플레이리스트 3개를 "editorPlayLists" 속성에 저장한다.
     */
    public static void selEditorPlayList(HttpServletRequest request, int uId) {
        SqlSession sqlSession = null;

        try {
            sqlSession = DdangoDB.connect();
            List<PlayListDTO> list = sqlSession.selectList("ddango_pl.selectEditorPlayList", uId);
            request.setAttribute("editorPlayLists", list);
            System.out.println(list);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 02 / FROM OUR PEOPLE: 특정 u_id를 제외한 유저들의 랜덤 플레이리스트 3개를 "randomPlayLists" 속성에 저장한다.
     */
    public static void selRandomPlayList(HttpServletRequest request, int excludeUId) {
        SqlSession sqlSession = null;

        try {
            sqlSession = DdangoDB.connect();
            List<PlayListDTO> list = sqlSession.selectList("ddango_pl.selectRandomPlayList", excludeUId);
            request.setAttribute("randomPlayLists", list);
            System.out.println(list);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

	public static void selAIPlayList(HttpServletRequest request) {
		 SqlSession sqlSession = null;

	        try {
	            sqlSession = DdangoDB.connect();
	            
	            List<AIEmotionDTO> list = sqlSession.selectList("ddango_pl.selectAIEmotion");
	            for (AIEmotionDTO emotion : list) {
	            	System.out.println(emotion.getE_id());
	            	emotion.setMusics(sqlSession.selectList("ddango_pl.selectAIPlayList", emotion.getE_id()));
				}

	            request.setAttribute("emotionList", list);
	        } catch (Exception e) {
	            e.printStackTrace();
	        } finally {
	            if (sqlSession != null) sqlSession.close();
	        }
		
	}

	public static String searchMusic(HttpServletRequest request) {
		
			System.out.println(request.getParameter("title"));
	        try(SqlSession sqlSession = DdangoDB.connect()) {
	            List<TrackDTO> list = sqlSession.selectList("ddango_pl.searchMusic", request.getParameter("title"));
	            Gson g = new Gson();
	            return g.toJson(list);	
	            
	            //	            return list;
	        } catch (Exception e) {
	            e.printStackTrace();
	        }
		return null;
	}

    /**
     * 상세 페이지용: 해당 플레이리스트의 총 좋아요 수(likeCount)와 로그인 유저의 좋아요 여부(liked) 조회
     */
    public static void selPlayListLikeInfo(HttpServletRequest request) {
        SqlSession sqlSession = null;

        try {
            String idParam = request.getParameter("no");
            if (idParam == null) {
                idParam = request.getParameter("p_id");
            }
            int pId = Integer.parseInt(idParam);

            sqlSession = DdangoDB.connect();

            int likeCount = sqlSession.selectOne("ddango_pll.countPlayListLike", pId);
            boolean liked = false;

            UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
            if (loginUser != null) {
                Map<String, Object> params = new HashMap<>();
                params.put("p_id", pId);
                params.put("u_id", loginUser.getU_id());
                int exists = sqlSession.selectOne("ddango_pll.checkPlayListLike", params);
                liked = (exists > 0);
            }

            request.setAttribute("likeCount", likeCount);
            request.setAttribute("liked", liked);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 로그인 유저가 좋아요 누른 플레이리스트 목록 조회
     */
    public static void selLikedPlayList(HttpServletRequest request, int uId) {
        SqlSession sqlSession = null;

        try {
            sqlSession = DdangoDB.connect();
            List<PlayListDTO> playLists = sqlSession.selectList("ddango_pll.selectPlayListLike", uId);
            request.setAttribute("playLists", playLists);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }
}
