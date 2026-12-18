/* global require, module */

const express = require("express");
const crypto = require("crypto");
const router = express.Router();
const pool = require("../config/db");
const exchangeRatesRouter = require("./exchangeRates");

const SUPPORTED_CURRENCIES = ["USD", "NGN", "GBP", "EUR", "CAD"];

// USE THE EXISTING CACHED EXCHANGE-RATE SYSTEM
const getExchangeRates = async () => {
  const exchangeRateData = await exchangeRatesRouter.getExchangeRates();

  if (
    !exchangeRateData ||
    exchangeRateData.success !== true ||
    !exchangeRateData.rates
  ) {
    throw new Error("Unable to retrieve exchange rates.");
  }

  const validatedRates = {};

  for (const code of SUPPORTED_CURRENCIES) {
    const rate = Number(exchangeRateData.rates[code]);

    if (!Number.isFinite(rate) || rate <= 0) {
      throw new Error(`Exchange rate unavailable for ${code}.`);
    }

    validatedRates[code] = rate;
  }

  return validatedRates;
};

// POST - CREATE A NEW ORDER
router.post("/", async (req, res) => {
  const {
    customer_id,
    email,
    currency,
    shipping_address,
    shipping_city,
    shipping_state,
    shipping_postal_code,
    shipping_country,
    items,
  } = req.body;

  if (
    !customer_id ||
    !email ||
    !currency ||
    !shipping_address ||
    !shipping_city ||
    !shipping_country ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide all required order information.",
    });
  }

  const orderCurrency = currency.trim().toUpperCase();

  if (!SUPPORTED_CURRENCIES.includes(orderCurrency)) {
    return res.status(400).json({
      success: false,
      message: "Selected currency is not supported.",
    });
  }

  // GET EXCHANGE RATES
  let rates;

  try {
    rates = await getExchangeRates();
  } catch (error) {
    console.error("Order exchange-rate error:", error.message);

    return res.status(503).json({
      success: false,
      message:
        "Currency conversion is temporarily unavailable. Please try again.",
    });
  }

  let connection;
  let transactionStarted = false;

  try {
    connection = await pool.getConnection();

    await connection.beginTransaction();
    transactionStarted = true;

    // VERIFY SELECTED CURRENCY
    const [currencies] = await connection.query(
      `SELECT currency_code
       FROM currencies
       WHERE currency_code = ? AND is_active = 1
       LIMIT 1`,
      [orderCurrency],
    );

    if (!currencies.length) {
      throw new Error("Selected currency is not supported.");
    }

    // VERIFY CUSTOMER
    const [customers] = await connection.query(
      `SELECT id, email
       FROM customers
       WHERE id = ? AND email = ?
       LIMIT 1`,
      [customer_id, email.trim().toLowerCase()],
    );

    if (!customers.length) {
      throw new Error("Customer not found.");
    }

    let totalAmount = 0;
    const orderItems = [];

    // VALIDATE PRODUCTS AND CALCULATE CONVERTED PRICES
    for (const item of items) {
      const productId = Number(item.product_id);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        throw new Error("Invalid product or quantity.");
      }

      const [products] = await connection.query(
        `SELECT id, name, price, currency, stock
         FROM products
         WHERE id = ? AND status = 'active'
         FOR UPDATE`,
        [productId],
      );

      if (!products.length) {
        throw new Error("One of the selected products is unavailable.");
      }

      const product = products[0];

      if (Number(product.stock) < quantity) {
        throw new Error(`Insufficient stock for ${product.name}.`);
      }

      const productCurrency = (product.currency || "USD").toUpperCase();

      if (productCurrency !== "USD") {
        throw new Error(
          `${product.name} must have a USD base price for currency conversion.`,
        );
      }

      const usdPrice = Number(product.price);

      if (!Number.isFinite(usdPrice) || usdPrice < 0) {
        throw new Error(`Invalid price for ${product.name}.`);
      }

      // CONVERT USD PRICE INTO CUSTOMER'S SELECTED CURRENCY
      const convertedUnitPrice = Number(
        (usdPrice * rates[orderCurrency]).toFixed(2),
      );

      const subtotal = Number((convertedUnitPrice * quantity).toFixed(2));

      totalAmount += subtotal;

      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        quantity,
        unit_price: convertedUnitPrice,
        currency: orderCurrency,
        subtotal,
      });
    }

    totalAmount = Number(totalAmount.toFixed(2));

    // GENERATE ORDER NUMBER
    const orderNumber = `SE-${Date.now()}-${crypto
      .randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    // CREATE ORDER
    const [orderResult] = await connection.query(
      `INSERT INTO orders (
        order_number,
        customer_id,
        email,
        total_amount,
        currency,
        payment_status,
        order_status,
        shipping_address,
        shipping_city,
        shipping_state,
        shipping_postal_code,
        shipping_country
      ) VALUES (?, ?, ?, ?, ?, 'pending', 'pending', ?, ?, ?, ?, ?)`,
      [
        orderNumber,
        customers[0].id,
        customers[0].email,
        totalAmount,
        orderCurrency,
        shipping_address,
        shipping_city,
        shipping_state || null,
        shipping_postal_code || null,
        shipping_country,
      ],
    );

    const orderId = orderResult.insertId;

    // SAVE ORDER ITEMS AND RESERVE STOCK
    for (const item of orderItems) {
      await connection.query(
        `INSERT INTO order_items (
          order_id,
          product_id,
          product_name,
          quantity,
          unit_price,
          currency,
          subtotal
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId,
          item.product_id,
          item.product_name,
          item.quantity,
          item.unit_price,
          item.currency,
          item.subtotal,
        ],
      );

      const [stockResult] = await connection.query(
        `UPDATE products
         SET stock = stock - ?
         WHERE id = ? AND stock >= ?`,
        [item.quantity, item.product_id, item.quantity],
      );

      if (stockResult.affectedRows !== 1) {
        throw new Error("Unable to reserve product stock.");
      }
    }

    // COMMIT TRANSACTION
    await connection.commit();
    transactionStarted = false;

    return res.status(201).json({
      success: true,
      message: "Order created successfully.",
      order: {
        id: orderId,
        order_number: orderNumber,
        total_amount: totalAmount,
        currency: orderCurrency,
        payment_status: "pending",
        items: orderItems,
      },
    });
  } catch (error) {
    if (connection && transactionStarted) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error("Order rollback error:", rollbackError);
      }
    }

    console.error("Create order error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Unable to create order.",
    });
  } finally {
    if (connection) {
      connection.release();
    }
  }
});

module.exports = router;
