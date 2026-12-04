create table chapter_emotion (
    ce_id number(30) primary key,
    bc_id number(30) not null,
    e_id number(30) not null
);

 create sequence chapter_emotion_seq;

SELECT
    ce.ce_id,
    ce.bc_id,
    bc.bc_number,
    bc.bc_title,
    ce.e_id,
    m.m_name_kor
FROM chapter_emotion ce
         JOIN book_chapter bc
              ON ce.bc_id = bc.bc_id
         JOIN mood_test m
              ON ce.e_id = m.m_id
ORDER BY ce.bc_id, ce.ce_id;

select * from chapter_emotion;
