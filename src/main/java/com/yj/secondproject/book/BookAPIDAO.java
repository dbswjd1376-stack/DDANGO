package com.yj.secondproject.book;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import javax.net.ssl.HttpsURLConnection;
import javax.servlet.http.HttpServletRequest;

import org.apache.ibatis.session.SqlSession;

import com.google.gson.Gson;
import com.yj.secondproject.DdangoDB;

public class BookAPIDAO {

	public static String searchBooks(HttpServletRequest request) {
		String title = request.getParameter("title");

		// 2. 검색어 설정
		String query = URLEncoder.encode(title, StandardCharsets.UTF_8);
		String apiUrl = "https://dapi.kakao.com/v3/search/book?size=5&page=1&query=" + query;

		Properties properties = new Properties();

		try (InputStream input = BookAPIDAO.class.getClassLoader().getResourceAsStream("keys.properties")) {

			properties.load(input);

			String apiKey = properties.getProperty("kakao.appkey");

			System.out.println("API KEY: " + apiKey);

			URL url = new URL(apiUrl);

			// 4. HTTP 연결
			HttpsURLConnection con = (HttpsURLConnection) url.openConnection();

			con.setRequestMethod("GET");
			con.setRequestProperty("Authorization", "KakaoAK " + apiKey);

			// 5. 응답 코드 확인
			int responseCode = con.getResponseCode();

			InputStream inputStream;

			if (responseCode == 200) {
				inputStream = con.getInputStream();
			} else {
				inputStream = con.getErrorStream();
			}

			// 6. 응답 데이터 읽기
			BufferedReader br = new BufferedReader(new InputStreamReader(inputStream, StandardCharsets.UTF_8));

			StringBuilder response = new StringBuilder();
			String line;

			while ((line = br.readLine()) != null) {
				response.append(line);
			}

			System.out.println("응답 코드 : " + responseCode);
			System.out.println(response);

			con.disconnect();
			return response.toString();

		} catch (Exception e) {
			e.printStackTrace();
		}
		return null;
	}

	public static String searchChapterMusic(HttpServletRequest request) {

		try(SqlSession ss = DdangoDB.connect()) {

			String title = request.getParameter("title");

			String normalizedTitle = title == null
					? ""
					: title.replaceAll("\\s+", "");

			int bId;

			if ("변신".equals(normalizedTitle)) {
				bId = 13;
			} else if ("지킬박사와하이드씨".equals(normalizedTitle)) {
				bId = 14;
			} else {
				return "[]";
			}


			List<Map<String, Object>> list =
					ss.selectList("ddango.searchChapterMusic", bId);

			Map<Integer, Map<String, Object>> chapterMap = new LinkedHashMap<>();

			for (Map<String, Object> row : list) {

				Integer bcId = ((Number) row.get("BC_ID")).intValue();

				if (!chapterMap.containsKey(bcId)) {

					Map<String, Object> chapter = new LinkedHashMap<>();

					chapter.put("bId", row.get("B_ID"));
					chapter.put("bcId", row.get("BC_ID"));
					chapter.put("bcNumber", row.get("BC_NUMBER"));
					chapter.put("bcTitle", row.get("BC_TITLE"));

					chapter.put("emotions", new ArrayList<Map<String, Object>>());

					chapterMap.put(bcId, chapter);
				}

				Map<String, Object> emotion = new LinkedHashMap<>();

				emotion.put("nameKor", row.get("M_NAME_KOR"));
				emotion.put("nameEng", row.get("M_NAME_ENG"));

				List<Map<String, Object>> emotions =
						(List<Map<String, Object>>) chapterMap.get(bcId).get("emotions");

				emotions.add(emotion);
			}

			List<Map<String, Object>> result =
					new ArrayList<>(chapterMap.values());

			Gson g = new Gson();
			return g.toJson(result);

		} catch (Exception e) {
			e.printStackTrace();
		}

		return "[]";
	}
}
