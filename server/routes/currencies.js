/* global require, module */

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// GET all active currencies
router.get("/", async (req, res) => {
  try {
    const [currencies] = await pool.query(
      `SELECT
        id,
        currency_code,
        currency_name,
        currency_symbol
       FROM currencies
       WHERE is_active = 1
       ORDER BY currency_name ASC`,
    );

    res.status(200).json({
      success: true,
      count: currencies.length,
      currencies,
    });
  } catch (error) {
    console.error("Fetch currencies error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch currencies.",
    });
  }
});

module.exports = router;
