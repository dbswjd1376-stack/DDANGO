package com.yj.secondproject.playlist;

import java.util.List;

import lombok.Data;

@Data
public class AIEmotionDTO {

	private int e_id;
	private String e_category;
	private List<AIPlayListDTO> musics;
}
