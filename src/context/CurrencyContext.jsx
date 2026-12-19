import { useEffect, useState } from "react";
import CurrencyContext from "./currencyStore";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const CurrencyProvider = ({ children }) => {
  const [currencies, setCurrencies] = useState([]);

  const [currency, setCurrency] = useState(
    () => localStorage.getItem("shopExpressCurrency") || "USD",
  );

  const [rates, setRates] = useState(null);
  const [loadingCurrencies, setLoadingCurrencies] = useState(true);
  const [loadingRates, setLoadingRates] = useState(true);

  // FETCH AVAILABLE CURRENCIES
  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const response = await fetch(`${API_URL}/currencies`);

        if (!response.ok) {
          throw new Error("Unable to fetch currencies.");
        }

        const data = await response.json();

        if (data.success && Array.isArray(data.currencies)) {
          setCurrencies(data.currencies);

          const savedCurrency = localStorage.getItem("shopExpressCurrency");

          const currencyExists = data.currencies.some(
            (item) => item.currency_code === savedCurrency,
          );

          if (savedCurrency && currencyExists) {
            setCurrency(savedCurrency);
          } else {
            setCurrency("USD");
            localStorage.setItem("shopExpressCurrency", "USD");
          }
        }
      } catch (error) {
        console.error("Currency error:", error);
      } finally {
        setLoadingCurrencies(false);
      }
    };

    fetchCurrencies();
  }, []);

  // FETCH AUTOMATIC EXCHANGE RATES
  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        const response = await fetch(`${API_URL}/exchange-rates`);

        if (!response.ok) {
          throw new Error("Unable to fetch exchange rates.");
        }

        const data = await response.json();

        if (data.success && data.base_currency === "USD" && data.rates) {
          setRates(data.rates);
        } else {
          throw new Error("Invalid exchange-rate data.");
        }
      } catch (error) {
        console.error("Exchange rate error:", error);
      } finally {
        setLoadingRates(false);
      }
    };

    fetchExchangeRates();
  }, []);

  // CHANGE SELECTED CURRENCY
  const changeCurrency = (newCurrency) => {
    if (!rates || !rates[newCurrency]) return;

    setCurrency(newCurrency);

    localStorage.setItem("shopExpressCurrency", newCurrency);
  };

  // CONVERT USD TO SELECTED CURRENCY
  const convertPrice = (usdPrice) => {
    if (!rates || !rates[currency]) {
      return usdPrice;
    }

    return usdPrice * rates[currency];
  };

  // FORMAT PRICE USING SELECTED CURRENCY
  const formatPrice = (usdPrice) => {
    const convertedPrice = convertPrice(usdPrice);

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(convertedPrice);
  };

  return (
    <CurrencyContext.Provider
      value={{
        currencies,
        currency,
        changeCurrency,
        loadingCurrencies,
        rates,
        loadingRates,
        convertPrice,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export default CurrencyProvider;
