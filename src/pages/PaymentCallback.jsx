import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, XCircle, LoaderCircle, ShoppingBag } from "lucide-react";

import { clearCart } from "../utils/cart";

import "./PaymentCallback.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const PaymentCallback = () => {
  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState(
    "Please wait while we confirm your payment.",
  );

  useEffect(() => {
    let active = true;

    const verifyPayment = async () => {
      const paymentStatus = searchParams.get("status");
      const transactionId = searchParams.get("transaction_id");
      const transactionReference =
        searchParams.get("tx_ref") || searchParams.get("reference");

      if (
        paymentStatus !== "successful" ||
        !transactionId ||
        !transactionReference
      ) {
        if (active) {
          setStatus("failed");
          setMessage(
            "Your payment was not completed. You can return to checkout and try again.",
          );
        }
        return;
      }

      try {
        const response = await fetch(`${API_URL}/payments/verify`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            transaction_id: transactionId,
            tx_ref: transactionReference,
          }),
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "We could not verify your payment.",
          );
        }

        if (!active) return;

        clearCart();

        setStatus("success");
        setMessage(
          result.message || "Your payment has been confirmed successfully.",
        );
      } catch (error) {
        if (!active) return;

        setStatus("failed");
        setMessage(
          error.message || "Payment verification failed. Please contact us.",
        );
      }
    };

    verifyPayment();

    return () => {
      active = false;
    };
  }, [searchParams]);

  return (
    <main className="payment-callback-page">
      <div className="payment-callback-card">
        {status === "verifying" && (
          <>
            <div className="payment-callback-icon verifying">
              <LoaderCircle size={42} />
            </div>

            <h1>Verifying Payment</h1>
            <p>{message}</p>
            <span className="payment-callback-small">
              Please do not close this page.
            </span>
          </>
        )}

        {status === "success" && (
          <>
            <div className="payment-callback-icon success">
              <CheckCircle2 size={46} />
            </div>

            <span className="payment-callback-label">PAYMENT CONFIRMED</span>

            <h1>Thank You for Your Order!</h1>

            <p>{message}</p>

            <p className="payment-callback-small">
              Your order has been received. Thank you for shopping with Shop
              Express.
            </p>

            <Link to="/shop" className="payment-callback-button">
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>
          </>
        )}

        {status === "failed" && (
          <>
            <div className="payment-callback-icon failed">
              <XCircle size={46} />
            </div>

            <span className="payment-callback-label failed-label">
              PAYMENT NOT CONFIRMED
            </span>

            <h1>Payment Unsuccessful</h1>

            <p>{message}</p>

            <Link to="/checkout" className="payment-callback-button">
              Try Again
            </Link>
          </>
        )}
      </div>
    </main>
  );
};

export default PaymentCallback;
