package com.yj.secondproject.book;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

// 챕터 하나 + 그 챕터의 감정 목록을 한 묶음으로 담는 객체
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChapterMoodDTO {
    private int bc_id;            // 챕터 번호 (나중에 chapter_emotion 저장 키)
    private int bc_number;        // 1, 2, 3
    private String bc_title;      // "1부" 등
    private List<MoodDTO> moods;  // 이 챕터의 감정 (최대 3개)
}
