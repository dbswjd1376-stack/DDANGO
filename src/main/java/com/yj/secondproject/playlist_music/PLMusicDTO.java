package com.yj.secondproject.playlist_music;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * PLAYLIST_MUSIC 테이블과 REC_SOURCE_TRACK 조인 결과를 담는 DTO
 */
@NoArgsConstructor
@AllArgsConstructor
@Data
public class PLMusicDTO {
    private int pm_id;          // PLAYLIST_MUSIC PK (수록곡 삭제 시 사용)
    private int p_id;           // PLAYLIST PK (어느 플레이리스트인지)
    private String track_key;   // REC_SOURCE_TRACK PK (곡 고유 키)

    // REC_SOURCE_TRACK 테이블에서 조인/조회해 오는 곡 정보
    private String track_name;
    private String artist_name;
    private String image_url;
    private String lastfm_url;
}
