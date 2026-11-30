-- Base de datos de teoria para u01jdbc (MySQL / XAMPP).
-- Ejecutar en phpMyAdmin (pestana SQL) antes de los demos y ejercicios.

CREATE DATABASE IF NOT EXISTS JdbcTeoria
  DEFAULT CHARACTER SET utf8mb4;

USE JdbcTeoria;

DROP TABLE IF EXISTS libros;

CREATE TABLE libros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  autor VARCHAR(100) NOT NULL,
  precio DECIMAL(8,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO libros (titulo, autor, precio, stock) VALUES
  ('Java Basico', 'Clase FP', 29.90, 10),
  ('SQL en la practica', 'Clase FP', 34.50, 8),
  ('Programacion en Java', 'Autor Demo', 45.00, 5),
  ('Bases de datos relacionales', 'Autor Demo', 39.00, 7);
