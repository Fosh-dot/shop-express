/* global require, module */

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// GET all active products
router.get("/", async (req, res) => {
  try {
    const [products] = await pool.query(
      `SELECT * FROM products
       WHERE status = 'active'
       ORDER BY created_at DESC`,
    );

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Fetch products error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch products.",
    });
  }
});

// GET one product by slug
router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

    const [products] = await pool.query(
      `SELECT * FROM products
       WHERE slug = ? AND status = 'active'
       LIMIT 1`,
      [slug],
    );

    if (products.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    res.status(200).json({
      success: true,
      product: products[0],
    });
  } catch (error) {
    console.error("Fetch product error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch product.",
    });
  }
});

module.exports = router;
