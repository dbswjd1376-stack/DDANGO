CREATE TABLE ai_music(
	a_id number(3) PRIMARY KEY,
	a_title VARCHAR2(50 char),
	a_url varchar2(200 char)
);

CREATE SEQUENCE ai_music_seq;

SELECT * FROM ai_music;


select * from (
		select p_id, p_img, p_name, p_description as p_desc, p_date, u_id
		from PLAYLIST
		where u_id = 2
		order by p_date desc
		)
		where rownum <= 3;


SELECT t.track_name,
       t.artist_name,
       t.image_url,
       t.lastfm_url
FROM (
    SELECT t.*,
           ROW_NUMBER() OVER (
               PARTITION BY track_name, artist_name
               ORDER BY track_key
           ) AS rn
    FROM rec_playlist_track t
    WHERE track_name LIKE 'd%'
) t
WHERE t.rn = 1;


