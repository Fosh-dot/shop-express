/* global require, module */

const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// Track order by tracking number
router.get("/:trackingNumber", async (req, res) => {
  try {
    const [shipments] = await pool.query(
      `SELECT tracking_number, carrier, shipping_status,
              tracking_url, shipped_at, estimated_delivery,
              delivered_at
       FROM shipments
       WHERE tracking_number = ?
       LIMIT 1`,
      [req.params.trackingNumber.trim()],
    );

    if (!shipments.length) {
      return res.status(404).json({
        success: false,
        message: "Tracking number not found.",
      });
    }

    res.json({ success: true, shipment: shipments[0] });
  } catch (error) {
    console.error("Tracking error:", error.message);
    res.status(500).json({
      success: false,
      message: "Unable to retrieve tracking information.",
    });
  }
});

module.exports = router;
