CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS settings;

CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE settings (
  setting_key VARCHAR(50) PRIMARY KEY,
  setting_value TEXT
);

CREATE TABLE skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  icon VARCHAR(40) NOT NULL,
  description TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  image VARCHAR(255),
  link VARCHAR(255),
  sort_order INT DEFAULT 0
);

CREATE TABLE services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(40) NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO settings (setting_key, setting_value) VALUES
('hero_first', 'Fitsum'),
('hero_last', 'Erbaye'),
('hero_intro', 'Fullstack web developer skilled in React, Node.js, Express, MySQL, Tailwind CSS and more. I build clean, fast and useful web systems.'),
('hero_image', ''),
('phone', ''),
('email', ''),
('telegram', ''),
('whatsapp', ''),
('linkedin', ''),
('github', ''),
('address', '');

INSERT INTO skills (name, icon, description, sort_order) VALUES
('HTML', 'html', 'Clean, well-structured and accessible markup for fast websites.', 1),
('CSS', 'css', 'Responsive, good-looking layouts that work on every device.', 2),
('JavaScript', 'js', 'Dynamic and interactive features with modern JavaScript.', 3),
('React', 'react', 'Fast, reusable components for scalable web apps.', 4),
('Node.js', 'node', 'Backend APIs and server-side applications.', 5),
('Express', 'express', 'REST APIs with routing, middleware and validation.', 6),
('MySQL', 'mysql', 'Relational database design, queries and migrations.', 7),
('Tailwind CSS', 'tailwind', 'Utility-first styling for quick, consistent UI.', 8);

INSERT INTO projects (title, description, image, link, sort_order) VALUES
('Dental Clinic System', 'A web app for patients, appointments and admin management.', '/projects/p1.png', '#', 1),
('Church Admin Dashboard', 'Admin dashboard to manage members, events and content.', '/projects/p2.png', '#', 2),
('Learning Management System', 'Online courses platform with students and instructors.', '/projects/p3.png', '#', 3),
('Fleet Management', 'Vehicles, drivers, maintenance and fuel tracking.', '/projects/p4.png', '#', 4);

INSERT INTO services (title, description, icon, sort_order) VALUES
('Web Development', 'Responsive, modern websites that combine looks and function.', 'web', 1),
('UI/UX Design', 'Clean, user-friendly interfaces that are easy to use.', 'design', 2),
('Web Optimization', 'Better speed, performance and SEO for your website.', 'speed', 3),
('Mobile Friendly Apps', 'Apps that feel good on phones, tablets and desktops.', 'mobile', 4),
('Custom Web Applications', 'Tailored systems built around your business needs.', 'app', 5),
('SEO', 'Keyword research and on-page work to rank higher.', 'seo', 6);