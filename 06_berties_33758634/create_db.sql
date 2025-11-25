-- Create database if it does not exist
CREATE DATABASE IF NOT EXISTS berties_books;

-- Use the database
USE berties_books;

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id INT AUTO_INCREMENT,
  name VARCHAR(50),
  price DECIMAL(5, 2) UNSIGNED,
  PRIMARY KEY (id)
);

-- Create application user
CREATE USER IF NOT EXISTS 'berties_books_app'@'localhost'
IDENTIFIED BY 'qwertyuiop';

-- Grant privileges on this database
GRANT ALL PRIVILEGES ON berties_books.* TO 'berties_books_app'@'localhost';
