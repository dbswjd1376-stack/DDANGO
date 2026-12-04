CREATE TABLE REVIEW (

         r_id NUMBER PRIMARY KEY,
         u_id NUMBER NOT NULL,
         r_title VARCHAR2(100 CHAR) NOT NULL,
         r_content VARCHAR2(1000 CHAR) NOT NULL,
         r_created_at DATE DEFAULT SYSDATE NOT NULL,
         r_updated_at DATE,
          CONSTRAINT review_user_fk
          FOREIGN KEY (u_id)
          REFERENCES USERS(u_id)

);

CREATE SEQUENCE REVIEW_SEQ START WITH 1 INCREMENT BY 1 NOCYCLE NOCACHE;


INSERT INTO REVIEW (r_id, u_id, r_title, r_content) VALUES
    (REVIEW_SEQ.NEXTVAL, 6,'감정별 노래 추천이라는 기능이 있다니!!!!!',
     '오늘 기분에 어울리는 노래를 추천받고 어떤 기분이 되고 싶은지도 고를 수 있어서 ㄹㅇ 신세계');


SELECT * FROM REVIEW;

ALTER TABLE REVIEW
    DROP CONSTRAINT REVIEW_USER_FK;

ALTER TABLE REVIEW
    ADD CONSTRAINT REVIEW_USER_FK
        FOREIGN KEY (u_id)
            REFERENCES USERS(u_id)
                ON DELETE CASCADE;

SELECT
    c.table_name,
    c.constraint_name,
    c.delete_rule
FROM user_constraints c
         JOIN user_constraints p
              ON c.r_constraint_name = p.constraint_name
                  AND c.r_owner = p.owner
WHERE c.constraint_type = 'R'
  AND p.table_name = 'USERS';
