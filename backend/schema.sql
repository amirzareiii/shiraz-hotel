CREATE DATABASE IF NOT EXISTS hotel_db CHARACTER SET utf8mb4;
USE hotel_db;

CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  email VARCHAR(255),
  phone_number VARCHAR(30),
  id_number VARCHAR(30),
  check_in DATE,
  guests INT,
  room_type VARCHAR(50),
  meal_option VARCHAR(50),
  nights INT,
  total_price DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  reservation_email VARCHAR(255),
  card_last4 CHAR(4),
  card_holder VARCHAR(100),
  paid_amount DECIMAL(10, 2),
  tracking_code VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
