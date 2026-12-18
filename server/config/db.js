/* global require, process, module */

const mysql = require("mysql2/promise");
require("dotenv").config();

// TiDB Cloud Database Connection
const pool = mysql.createPool({
  host: process.env.TIDB_HOST,
  port: Number(process.env.TIDB_PORT) || 4000,
  user: process.env.TIDB_USER,
  password: process.env.TIDB_PASSWORD,
  database: process.env.TIDB_DATABASE,

  // Secure TLS connection
  ssl: {
    minVersion: "TLSv1.2",
  },

  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10,
  idleTimeout: 60000,
  queueLimit: 0,
});

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();

    console.log("================================");
    console.log("SHOP EXPRESS DATABASE");
    console.log("================================");
    console.log("TiDB Cloud connected successfully!");
    console.log(`Database: ${process.env.TIDB_DATABASE}`);
    console.log("================================");

    connection.release();
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

testConnection();

module.exports = pool;
