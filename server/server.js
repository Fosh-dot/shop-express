/* global require, process */

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./config/db");

const productsRoute = require("./routes/products");
const customersRoute = require("./routes/customers");
const ordersRoute = require("./routes/orders");
const currenciesRoute = require("./routes/currencies");
const exchangeRatesRoute = require("./routes/exchangeRates");
const shipmentsRoute = require("./routes/shipments");
const paymentsRoute = require("./routes/payments");

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  "https://shopexpressonline.com",
  "https://www.shopexpressonline.com",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Shop Express API",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Shop Express API is running",
  });
});

app.get("/api/db-test", async (req, res) => {
  try {
    const [result] = await pool.query("SELECT 1 AS database_connected");

    res.json({
      success: true,
      message: "TiDB Cloud connected successfully",
      database: result[0].database_connected === 1,
    });
  } catch (error) {
    console.error("Database test:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// CUSTOMER-FACING API ROUTES
app.use("/api/products", productsRoute);
app.use("/api/customers", customersRoute);
app.use("/api/orders", ordersRoute);
app.use("/api/currencies", currenciesRoute);
app.use("/api/exchange-rates", exchangeRatesRoute);
app.use("/api/shipments", shipmentsRoute);
app.use("/api/payments", paymentsRoute);

app.listen(PORT, () => {
  console.log(`Shop Express API running on port ${PORT}`);
});
