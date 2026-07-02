-- Run this in MySQL Workbench (File > Open SQL Script, then execute)
-- Creates the database and table used by StudentListApp

CREATE DATABASE IF NOT EXISTS `c237_studentlistapp`;
USE `c237_studentlistapp`;

CREATE TABLE IF NOT EXISTS `student` (
  `studentId` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(200) NOT NULL,
  `dob` DATE NOT NULL,
  `contact` VARCHAR(10) NOT NULL,
  `image` VARCHAR(1000) NOT NULL,
  PRIMARY KEY (`studentId`)
) ENGINE=InnoDB;

-- Sample data (optional — feel free to replace image URLs with your own)
INSERT INTO `student` (`name`, `dob`, `contact`, `image`) VALUES
('John Edward', '2007-05-08', '98765432', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d'),
('Mary Thomson', '2006-02-06', '98765678', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330'),
('Benny Teo', '2006-08-18', '98789879', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e');
