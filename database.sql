-- Database: sigap_kota (untuk XAMPP / SQLyog)
CREATE DATABASE IF NOT EXISTS sigap_kota CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE sigap_kota;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  identifier VARCHAR(50) NOT NULL UNIQUE COMMENT 'Username untuk Admin, NIK 16-digit untuk Warga',
  name VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('ADMIN', 'WARGA') NOT NULL DEFAULT 'WARGA',
  nip VARCHAR(50) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Default Admin (username: admin, password: admin123)
INSERT IGNORE INTO users (identifier, name, password_hash, role, nip)
VALUES ('admin', 'Administrator SIGAP KOTA', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'ADMIN', '19920415 201503 1 004');
