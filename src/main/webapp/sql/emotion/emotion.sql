create table emotion (
    e_id number(30) primary key,
    e_name varchar2(50 char) not null,
    e_parent_id varchar2(50 char)not null
);

create sequence emotion_seq;

insert into emotion values (emotion_seq.nextval, '기쁨', '행복');

select * from emotion;

SELECT COUNT(*)
FROM COMBINATION c
WHERE c.GENRE_CODE = 'pop'
  AND (
          SELECT COUNT(*)
          FROM COMBINATION_MOOD m
          WHERE m.COMBINATION_ID = c.COMBINATION_ID
      ) = 2
  AND (
          SELECT COUNT(*)
          FROM COMBINATION_MOOD m
          WHERE m.COMBINATION_ID = c.COMBINATION_ID
            AND m.MOOD_CODE IN ('happiness', 'nostalgia')
      ) = 2;

SELECT
    c.COMBINATION_ID,
    c.GENRE_CODE,
    p.PLAYLIST_ID,
    p.TITLE
FROM COMBINATION c
         JOIN COMBINATION_MOOD m
              ON c.COMBINATION_ID = m.COMBINATION_ID
         JOIN REC_PLAYLIST p
              ON p.COMBINATION_ID = c.COMBINATION_ID
WHERE c.GENRE_CODE = 'pop'
  AND c.COMBINATION_ID IN (
    SELECT COMBINATION_ID
    FROM COMBINATION_MOOD
    WHERE MOOD_CODE IN ('happiness', 'nostalgia')
    GROUP BY COMBINATION_ID
    HAVING COUNT(DISTINCT MOOD_CODE) = 2
)
ORDER BY p.PLAYLIST_ID;

SELECT COUNT(DISTINCT p.PLAYLIST_ID) AS PLAYLIST_COUNT
FROM COMBINATION c
         JOIN COMBINATION_MOOD m
              ON c.COMBINATION_ID = m.COMBINATION_ID
         JOIN REC_PLAYLIST p
              ON p.COMBINATION_ID = c.COMBINATION_ID
WHERE c.GENRE_CODE = 'pop'
  AND c.COMBINATION_ID IN (
    SELECT COMBINATION_ID
    FROM COMBINATION_MOOD
    WHERE MOOD_CODE IN ('happiness', 'nostalgia')
    GROUP BY COMBINATION_ID
    HAVING COUNT(DISTINCT MOOD_CODE) = 2
);


SELECT
    c.COMBINATION_ID,
    COUNT(DISTINCT p.PLAYLIST_ID) AS PLAYLIST_COUNT
FROM COMBINATION c
         JOIN REC_PLAYLIST p
              ON p.COMBINATION_ID = c.COMBINATION_ID
WHERE c.GENRE_CODE = 'pop'

  AND (
          SELECT COUNT(*)
          FROM COMBINATION_MOOD m
          WHERE m.COMBINATION_ID = c.COMBINATION_ID
      ) = 2

  AND (
          SELECT COUNT(*)
          FROM COMBINATION_MOOD m
          WHERE m.COMBINATION_ID = c.COMBINATION_ID
            AND m.MOOD_CODE IN ('happiness', 'nostalgia')
      ) = 2

GROUP BY c.COMBINATION_ID;