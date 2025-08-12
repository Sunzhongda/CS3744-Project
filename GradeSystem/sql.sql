CREATE DATABASE `Reservation`;
USE `Reservation`; 

/*用户(学生,教师,管理员)*/
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
  `uid` INT NOT NULL AUTO_INCREMENT,
  `username` VARCHAR(100) NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `password` VARCHAR(200) NOT NULL,
  `role` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`uid`)
) ENGINE=INNODB  DEFAULT CHARSET=utf8;

/*教室*/
DROP TABLE IF EXISTS `classroom`;
CREATE TABLE `classroom` (
  `cid` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `buildingName` VARCHAR(100) NOT NULL,
  `uid` INT NOT NULL,
  PRIMARY KEY (`cid`)
) ENGINE=INNODB  DEFAULT CHARSET=utf8;
ALTER TABLE `classroom` ADD CONSTRAINT FK_classroom_user FOREIGN KEY(uid) REFERENCES `user`(uid);


/*老师所属科目*/
DROP TABLE IF EXISTS `subject`;
CREATE TABLE `subject` (
  `sid` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `uid` INT NOT NULL,
  PRIMARY KEY (`sid`)
) ENGINE=INNODB  DEFAULT CHARSET=utf8;
ALTER TABLE `subject` ADD CONSTRAINT FK_subject_user FOREIGN KEY(uid) REFERENCES `user`(uid);

/*老师所属科目*/
DROP TABLE IF EXISTS `subject_user`;
CREATE TABLE `subject_user` (
  `sid` INT NOT NULL,
  `uid` INT NOT NULL,
  PRIMARY KEY (`sid`,`uid`)
) ENGINE=INNODB  DEFAULT CHARSET=utf8;
ALTER TABLE `subject_user` ADD CONSTRAINT FK_subject_user_user FOREIGN KEY(uid) REFERENCES `user`(uid);
ALTER TABLE `subject_user` ADD CONSTRAINT FK_subject_user_subject FOREIGN KEY(sid) REFERENCES `subject`(sid);


/*课程*/
DROP TABLE IF EXISTS `exam`;
CREATE TABLE `exam` (
  `examNumber` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `cid` INT NOT NULL,
  `startTime` TIMESTAMP DEFAULT NOW(),
  `endTime` TIMESTAMP DEFAULT NOW(),
  `uid` INT NOT NULL,
  PRIMARY KEY (`examNumber`)
) ENGINE=INNODB  DEFAULT CHARSET=utf8;
ALTER TABLE `exam` ADD CONSTRAINT FK_exam_user FOREIGN KEY(uid) REFERENCES `user`(uid);
ALTER TABLE `exam` ADD CONSTRAINT FK_exam_classroom FOREIGN KEY(cid) REFERENCES `classroom`(cid);

/*考试成绩*/
DROP TABLE IF EXISTS `grades`;
CREATE TABLE `grades` (
  `gradesNumber` INT NOT NULL AUTO_INCREMENT,
  `date` TIMESTAMP DEFAULT NOW(),
  `examNumber` INT NOT NULL,
  `score` float default null,
  `uid` INT NOT NULL,
  PRIMARY KEY (`gradesNumber`)
) ENGINE=INNODB  DEFAULT CHARSET=utf8;
ALTER TABLE `grades` ADD CONSTRAINT FK_grades_user FOREIGN KEY(uid) REFERENCES `user`(uid);
ALTER TABLE `grades` ADD CONSTRAINT FK_grades_exam FOREIGN KEY(examNumber) REFERENCES `exam`(examNumber);


INSERT INTO `user`(username,`name`,`password`,`role`)VALUES('root','admin','123456','admin');

INSERT INTO `subject`(`name`,`uid`)VALUES('Default','1');