const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  multipleStatements: true,
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL connected.");

  db.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``, (err) => {
    if (err) throw err;

    db.query(`USE \`${process.env.DB_NAME}\``, (err) => {
      if (err) throw err;

      const sql = `
        CREATE TABLE IF NOT EXISTS department (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100) NOT NULL UNIQUE,
          description TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS jobrole (
          id INT AUTO_INCREMENT PRIMARY KEY,
          title VARCHAR(100) NOT NULL UNIQUE,
          description TEXT,
          department_id INT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (department_id) REFERENCES department(id) ON DELETE SET NULL
        );

        CREATE TABLE IF NOT EXISTS employee (
          id INT AUTO_INCREMENT PRIMARY KEY,
          first_name VARCHAR(100) NOT NULL,
          last_name VARCHAR(100) NOT NULL,
          email VARCHAR(150) NOT NULL UNIQUE,
          phone VARCHAR(20),
          hire_date DATE,
          department_id INT,
          jobrole_id INT,
          salary DECIMAL(10,2),
          status ENUM('active','inactive') DEFAULT 'active',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (department_id) REFERENCES department(id) ON DELETE SET NULL,
          FOREIGN KEY (jobrole_id) REFERENCES jobrole(id) ON DELETE SET NULL
        );

        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(100) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          email VARCHAR(150) NOT NULL UNIQUE,
          role ENUM('admin','user') DEFAULT 'user',
          employee_id INT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (employee_id) REFERENCES employee(id) ON DELETE SET NULL
        );
      `;

      db.query(sql, (err) => {
        if (err) throw err;
        console.log("Database 'smart' and all tables are ready.");
      });
    });
  });
});

module.exports = db;
