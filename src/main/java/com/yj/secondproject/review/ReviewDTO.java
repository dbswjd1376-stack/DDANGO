package com.yj.secondproject.review;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ReviewDTO {

    private int r_id;
    private int u_id;
    private String r_title;
    private String r_content;
    private Date r_created_at;
    private Date r_updated_at;
    private String u_nickname;

}