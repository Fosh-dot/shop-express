/* global require, module */

const express = require("express");
const router = express.Router();

const API_URL = "https://open.er-api.com/v6/latest/USD";

const REQUIRED_CURRENCIES = ["USD", "NGN", "GBP", "EUR", "CAD"];

let cachedRates = null;
let cacheExpiresAt = 0;

// FETCH AND CACHE EXCHANGE RATES
const getExchangeRates = async () => {
  // Return cached rates when still valid
  if (cachedRates && Date.now() < cacheExpiresAt) {
    return {
      ...cachedRates,
      cached: true,
    };
  }

  try {
    const response = await fetch(API_URL, {
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`Exchange API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.result !== "success" || !data.rates) {
      throw new Error("Invalid exchange-rate response.");
    }

    const rates = {};

    REQUIRED_CURRENCIES.forEach((code) => {
      const rate = data.rates[code];

      if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
        throw new Error(`Exchange rate unavailable for ${code}`);
      }

      rates[code] = rate;
    });

    const nextUpdate = data.time_next_update_unix
      ? data.time_next_update_unix * 1000
      : Date.now() + 24 * 60 * 60 * 1000;

    cachedRates = {
      success: true,
      base_currency: "USD",
      rates,
      last_updated: data.time_last_update_utc,
      next_update: data.time_next_update_utc,
      provider: "ExchangeRate-API",
    };

    cacheExpiresAt = Math.max(nextUpdate, Date.now() + 60000);

    return {
      ...cachedRates,
      cached: false,
    };
  } catch (error) {
    console.error("Exchange rates error:", error.message);

    if (cachedRates) {
      return {
        ...cachedRates,
        cached: true,
        using_previous_rates: true,
      };
    }

    throw error;
  }
};

// GET EXCHANGE RATES
router.get("/", async (req, res) => {
  try {
    const exchangeRates = await getExchangeRates();

    return res.status(200).json(exchangeRates);
  } catch {
    return res.status(503).json({
      success: false,
      message: "Unable to retrieve exchange rates. Please try again later.",
    });
  }
});

// EXPOSE THE SHARED EXCHANGE-RATE FUNCTION
router.getExchangeRates = getExchangeRates;

module.exports = router;
