package com.yj.secondproject.playlist;


import lombok.Data;

@Data
public class TrackDTO {

	private String track_key;
	private String track_name;
	private String artist_name;
	private String image_url;
	private String lastfm_url;
	private String mood_codes;
	
}
