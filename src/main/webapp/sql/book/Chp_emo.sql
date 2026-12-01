create table chapter_emotion (
    ce_id number(30) primary key,
    bc_id number(30) not null,
    e_id number(30) not null
);

 create sequence chapter_emotion_seq;