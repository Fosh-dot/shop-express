/* global require, module */

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// POST - Register or update a customer
router.post("/", async (req, res) => {
  try {
    const { first_name, last_name, email, phone, country } = req.body;

    // Validate required fields
    if (!first_name || !last_name || !email) {
      return res.status(400).json({
        success: false,
        message: "First name, last name and email are required.",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const customerEmail = email.trim().toLowerCase();

    // Insert customer or update existing customer
    await pool.query(
      `INSERT INTO customers
        (first_name, last_name, email, phone, country)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        first_name = VALUES(first_name),
        last_name = VALUES(last_name),
        phone = VALUES(phone),
        country = VALUES(country)`,
      [
        first_name.trim(),
        last_name.trim(),
        customerEmail,
        phone || null,
        country || null,
      ],
    );

    // Retrieve the saved customer
    const [customers] = await pool.query(
      `SELECT id, first_name, last_name, email, phone, country
       FROM customers
       WHERE email = ?
       LIMIT 1`,
      [customerEmail],
    );

    res.status(200).json({
      success: true,
      message: "Customer information saved successfully.",
      customer: customers[0],
    });
  } catch (error) {
    console.error("Customer API error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to save customer information.",
    });
  }
});

module.exports = router;
