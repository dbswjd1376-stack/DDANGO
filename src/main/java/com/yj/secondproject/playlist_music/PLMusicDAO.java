package com.yj.secondproject.playlist_music;

import com.yj.secondproject.DdangoDB;
import com.yj.secondproject.playlist.PlayListDTO;
import com.yj.secondproject.users.UserDTO;
import org.apache.ibatis.session.SqlSession;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class PLMusicDAO {

    /**
     * 노래 추가 화면(playListAddMusic.jsp)용 조회:
     * 검색어(keyword)가 없으면 랜덤 10곡, 있으면 제목/가수 검색 결과를 "tracks"에 저장한다.
     */
    public static void selTracksForAdd(HttpServletRequest request) {
        SqlSession sqlSession = null;

        try {
            String keyword = request.getParameter("keyword");
            sqlSession = DdangoDB.connect();

            List<PLMusicDTO> tracks;
            if (keyword == null || keyword.trim().isEmpty()) {
                tracks = sqlSession.selectList("ddango_plm.selectRandomTracks");
            } else {
                String trimmed = keyword.trim();
                int pageSize = 10;   // 한 페이지당 10곡
                int blockSize = 5;   // 하단 페이지 번호 5개씩 표시

                int page = 1;
                String pageParam = request.getParameter("page");
                if (pageParam != null) {
                    try {
                        page = Integer.parseInt(pageParam);
                    } catch (NumberFormatException e) {
                        page = 1;
                    }
                }

                int totalCount = sqlSession.selectOne("ddango_plm.countSourceTracks", trimmed);
                int totalPage = (totalCount + pageSize - 1) / pageSize;
                if (totalPage == 0) totalPage = 1;

                if (page < 1) page = 1;
                if (page > totalPage) page = totalPage;

                int offset = (page - 1) * pageSize;

                Map<String, Object> params = new HashMap<>();
                params.put("keyword", trimmed);
                params.put("offset", offset);
                params.put("pageSize", pageSize);

                tracks = sqlSession.selectList("ddango_plm.searchSourceTracks", params);

                int startPage = ((page - 1) / blockSize) * blockSize + 1;
                int endPage = Math.min(startPage + blockSize - 1, totalPage);

                request.setAttribute("totalCount", totalCount);
                request.setAttribute("currentPage", page);
                request.setAttribute("totalPage", totalPage);
                request.setAttribute("startPage", startPage);
                request.setAttribute("endPage", endPage);
                request.setAttribute("offset", offset);
            }
            request.setAttribute("tracks", tracks);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 선택한 플레이리스트(p_id 또는 no)에 담긴 수록곡 목록을 조회해 "musics"에 저장한다.
     */
    public static void selPlayListMusics(HttpServletRequest request) {
        SqlSession sqlSession = null;

        try {
            String idParam = request.getParameter("p_id");
            if (idParam == null) {
                idParam = request.getParameter("no");
            }
            int pId = Integer.parseInt(idParam);

            sqlSession = DdangoDB.connect();
            List<PLMusicDTO> musics = sqlSession.selectList("ddango_plm.selectPlayListMusics", pId);
            request.setAttribute("musics", musics);
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 플레이리스트(p_id)에 선택한 노래(track_key)를 추가한다.
     */
    public static void addPlayListMusic(HttpServletRequest request) {
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            return;
        }

        SqlSession sqlSession = null;

        try {
            int pId = Integer.parseInt(request.getParameter("p_id"));
            String trackKey = request.getParameter("track_key");

            sqlSession = DdangoDB.connect();
            PlayListDTO pl = sqlSession.selectOne("ddango_pl.selectOnePlayList", pId);
            if (pl == null || pl.getU_id() != loginUser.getU_id()) {
                return;
            }

            PLMusicDTO dto = new PLMusicDTO();
            dto.setP_id(pId);
            dto.setTrack_key(trackKey);

            if (sqlSession.insert("ddango_plm.insertPlayListMusic", dto) == 1) {
                sqlSession.commit(); // MyBatis INSERT는 commit 필수
                System.out.println("플레이리스트 노래 추가 성공");
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }

    /**
     * 플레이리스트에서 수록곡 1건(pm_id)을 삭제한다.
     */
    public static void delPlayListMusic(HttpServletRequest request) {
        UserDTO loginUser = (UserDTO) request.getSession().getAttribute("loginUser");
        if (loginUser == null) {
            return;
        }

        SqlSession sqlSession = null;

        try {
            int pmId = Integer.parseInt(request.getParameter("pm_id"));
            Map<String, Object> params = new HashMap<>();
            params.put("pm_id", pmId);
            params.put("u_id", loginUser.getU_id());

            sqlSession = DdangoDB.connect();
            if (sqlSession.delete("ddango_plm.deletePlayListMusic", params) == 1) {
                sqlSession.commit();
                System.out.println("플레이리스트 노래 삭제 성공");
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (sqlSession != null) sqlSession.close();
        }
    }
}
