
USE fsd_lab;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    roll_no VARCHAR(20) UNIQUE,
    password VARCHAR(255),
    contact VARCHAR(15)
);