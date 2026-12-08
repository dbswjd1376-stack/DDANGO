package com.yj.secondproject.playlist;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlayListDTO {
    private int p_id;
    private String p_img;
    private String p_name;
    private String p_desc;
    private Date p_date;
    private int u_id;
    private String u_nickname;
    private int like_count;

    public PlayListDTO(int p_id, String p_img, String p_name, String p_desc, Date p_date, int u_id) {
        this.p_id = p_id;
        this.p_img = p_img;
        this.p_name = p_name;
        this.p_desc = p_desc;
        this.p_date = p_date;
        this.u_id = u_id;
    }
}
