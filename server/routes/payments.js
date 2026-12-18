/* global require, module, process */

const express = require("express");
const crypto = require("crypto");
const router = express.Router();
const pool = require("../config/db");

const SUPPORTED_CURRENCIES = ["USD", "NGN", "GBP", "EUR", "CAD"];

// ==========================================
// INITIALIZE FLUTTERWAVE PAYMENT
// ==========================================

router.post("/initialize", async (req, res) => {
  let paymentId;

  try {
    const { order_id } = req.body;

    const orderId = Number(order_id);

    if (!Number.isSafeInteger(orderId) || orderId <= 0) {
      return res.status(400).json({
        success: false,
        message: "A valid order ID is required.",
      });
    }

    if (!process.env.FLW_SECRET_KEY || !process.env.FRONTEND_URL) {
      return res.status(500).json({
        success: false,
        message: "Payment configuration is incomplete.",
      });
    }

    // Accept only supported payment selections.
    const requestedMethod = String(
      req.body.payment_method || "flutterwave",
    ).toLowerCase();

    if (!["card", "flutterwave"].includes(requestedMethod)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported payment method.",
      });
    }

    const [orders] = await pool.query(
      `SELECT id, order_number, email, total_amount,
              currency, payment_status
       FROM orders
       WHERE id = ?
       LIMIT 1`,
      [orderId],
    );

    if (!orders.length) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const order = orders[0];

    if (order.payment_status === "successful") {
      return res.status(409).json({
        success: false,
        message: "This order has already been paid.",
      });
    }

    const amount = Number(order.total_amount);
    const currency = String(order.currency || "").toUpperCase();

    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order amount.",
      });
    }

    if (!SUPPORTED_CURRENCIES.includes(currency)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported payment currency.",
      });
    }

    if (!order.email) {
      return res.status(400).json({
        success: false,
        message: "Customer email is required for payment.",
      });
    }

    const reference = `SE-${crypto.randomUUID()}`;

    // Create the pending payment record before contacting Flutterwave.
    const [insertResult] = await pool.query(
      `INSERT INTO payments
       (
         order_id,
         payment_reference,
         payment_provider,
         amount,
         currency,
         payment_status,
         payment_method
       )
       VALUES (?, ?, 'flutterwave', ?, ?, 'pending', ?)`,
      [order.id, reference, amount, currency, requestedMethod],
    );

    paymentId = insertResult.insertId;

    // Card selection restricts checkout to cards.
    // Flutterwave selection allows Flutterwave's available payment options.
    const paymentOptions = requestedMethod === "card" ? "card" : undefined;

    const payload = {
      tx_ref: reference,
      amount,
      currency,
      redirect_url: `${process.env.FRONTEND_URL.replace(/\/$/, "")}/payment/callback`,
      customer: {
        email: order.email,
      },
      customizations: {
        title: "Shop Express",
        description: `Payment for order ${order.order_number}`,
      },
      meta: {
        order_id: order.id,
        order_number: order.order_number,
      },
    };

    if (paymentOptions) {
      payload.payment_options = paymentOptions;
    }

    const response = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.FLW_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(20000),
    });

    const result = await response.json();

    if (!response.ok || result.status !== "success" || !result.data?.link) {
      console.error("Flutterwave initialization:", result);

      await pool.query(
        `UPDATE payments
         SET payment_status = 'failed'
         WHERE id = ? AND payment_status = 'pending'`,
        [paymentId],
      );

      return res.status(502).json({
        success: false,
        message: "Unable to start payment. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      checkout_url: result.data.link,
      reference,
      payment_method: requestedMethod,
    });
  } catch (error) {
    console.error("Payment initialization error:", error);

    if (paymentId) {
      try {
        await pool.query(
          `UPDATE payments
           SET payment_status = 'failed'
           WHERE id = ? AND payment_status = 'pending'`,
          [paymentId],
        );
      } catch (updateError) {
        console.error("Unable to update failed payment:", updateError);
      }
    }

    return res.status(500).json({
      success: false,
      message: "Unable to initialize payment.",
    });
  }
});

// ==========================================
// VERIFY FLUTTERWAVE PAYMENT
// ==========================================

router.post("/verify", async (req, res) => {
  let connection;
  let transactionStarted = false;

  try {
    const transactionId = String(req.body.transaction_id || "").trim();

    const reference = String(
      req.body.tx_ref || req.body.reference || "",
    ).trim();

    if (!/^\d+$/.test(transactionId) || !reference) {
      return res.status(400).json({
        success: false,
        message: "A valid transaction ID and payment reference are required.",
      });
    }

    if (!process.env.FLW_SECRET_KEY) {
      return res.status(500).json({
        success: false,
        message: "Payment configuration is incomplete.",
      });
    }

    // Find the original payment.
    const [payments] = await pool.query(
      `SELECT
         id,
         order_id,
         payment_reference,
         amount,
         currency,
         payment_status
       FROM payments
       WHERE payment_reference = ?
         AND payment_provider = 'flutterwave'
       LIMIT 1`,
      [reference],
    );

    if (!payments.length) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found.",
      });
    }

    const payment = payments[0];

    if (payment.payment_status === "successful") {
      return res.status(200).json({
        success: true,
        message: "Payment already verified.",
      });
    }

    if (payment.payment_status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "This payment is no longer awaiting verification.",
      });
    }

    // Verify directly with Flutterwave.
    const response = await fetch(
      `https://api.flutterwave.com/v3/transactions/${encodeURIComponent(transactionId)}/verify`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${process.env.FLW_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(20000),
      },
    );

    const result = await response.json();
    const transaction = result.data;

    const expectedAmount = Number(payment.amount);
    const paidAmount = Number(transaction?.amount);

    const isValid =
      response.ok &&
      result.status === "success" &&
      transaction &&
      transaction.status === "successful" &&
      String(transaction.tx_ref) === payment.payment_reference &&
      String(transaction.currency).toUpperCase() ===
        String(payment.currency).toUpperCase() &&
      Number.isFinite(paidAmount) &&
      paidAmount >= expectedAmount;

    if (!isValid) {
      console.error("Flutterwave verification mismatch:", {
        responseStatus: response.status,
        transactionStatus: transaction?.status,
        referenceMatches: transaction?.tx_ref === payment.payment_reference,
        currencyMatches:
          String(transaction?.currency).toUpperCase() ===
          String(payment.currency).toUpperCase(),
        expectedAmount,
        paidAmount,
      });

      return res.status(400).json({
        success: false,
        message: "Payment verification failed.",
      });
    }

    // Update payment and order atomically.
    connection = await pool.getConnection();

    await connection.beginTransaction();
    transactionStarted = true;

    const [lockedPayments] = await connection.query(
      `SELECT id, order_id, payment_status
       FROM payments
       WHERE id = ?
       FOR UPDATE`,
      [payment.id],
    );

    if (!lockedPayments.length) {
      throw new Error("Payment record not found.");
    }

    if (lockedPayments[0].payment_status === "successful") {
      await connection.commit();
      transactionStarted = false;

      return res.status(200).json({
        success: true,
        message: "Payment already verified.",
      });
    }

    if (lockedPayments[0].payment_status !== "pending") {
      throw new Error("This payment is not awaiting verification.");
    }

    await connection.query(
      `UPDATE payments
       SET transaction_id = ?,
           payment_status = 'successful',
           paid_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [String(transaction.id), payment.id],
    );

    await connection.query(
      `UPDATE orders
       SET payment_status = 'successful',
           order_status = 'processing'
       WHERE id = ?
         AND payment_status <> 'successful'`,
      [payment.order_id],
    );

    await connection.commit();
    transactionStarted = false;

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
    });
  } catch (error) {
    if (connection && transactionStarted) {
      await connection.rollback();
    }

    console.error("Payment verification error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify payment.",
    });
  } finally {
    if (connection) {
      connection.release();
    }
  }
});

module.exports = router;
