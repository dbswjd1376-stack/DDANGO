package com.yj.secondproject.book;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Properties;

import javax.net.ssl.HttpsURLConnection;
import javax.servlet.http.HttpServletRequest;

import org.apache.ibatis.session.SqlSession;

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

	public String searchChapterMusic(HttpServletRequest request) {
		
		try(SqlSession ss = DdangoDB.connect()) {
			
		} catch (Exception e) {
			e.printStackTrace();
		}
		
		
		return null;
	}

}
