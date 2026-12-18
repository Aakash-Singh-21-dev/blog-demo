CREATE DATABASE IF NOT EXISTS blog_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE blog_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  excerpt VARCHAR(300) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO posts (title, excerpt, content, author) VALUES
('Getting Started with React',
 'React lets you build user interfaces from small reusable pieces.',
 'React is a JavaScript library for building user interfaces. You write small pieces called components, and combine them to build full pages. Each component can hold its own data and respond to user actions.',
 'Aakash'),
('Why PHP Still Matters',
 'PHP powers a huge part of the web, from small sites to big platforms.',
 'PHP runs on the server and talks to databases. When a user logs in or submits a form, PHP checks the data, saves it, and sends a reply back. It is easy to start with and widely supported.',
 'Aakash'),
('Understanding Databases',
 'A database stores your data in tables so it can be saved and found later.',
 'A database keeps information organized in tables made of rows and columns. SQL is the language used to add, read, update and delete that information. MySQL is one of the most popular databases.',
 'Aakash');

 CREATE TABLE favourites (
  user_id INT NOT NULL,
  post_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, post_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE
);