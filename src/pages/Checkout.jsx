import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LockKeyhole, ShoppingBag, Truck } from "lucide-react";

import { getCart, getCartSubtotal } from "../utils/cart";
import { useCurrency } from "../context/useCurrency";

import "./Checkout.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const Checkout = () => {
  const navigate = useNavigate();
  const { formatPrice, loadingRates, currency } = useCurrency();

  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("flutterwave");
  const [sameBillingAddress, setSameBillingAddress] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    country: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    phone: "",
  });

  useEffect(() => {
    const loadCart = () => setCart(getCart());

    loadCart();

    window.addEventListener("shopExpressCartUpdated", loadCart);

    return () => {
      window.removeEventListener("shopExpressCartUpdated", loadCart);
    };
  }, []);

  const subtotal = getCartSubtotal();

  // Shipping remains zero until delivery pricing is configured.
  const shipping = 0;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!cart.length) {
      navigate("/shop");
      return;
    }

    if (paymentMethod === "paypal") {
      setCheckoutError(
        "PayPal checkout is not connected yet. Please select Flutterwave or Card.",
      );
      return;
    }

    if (!sameBillingAddress) {
      setCheckoutError(
        "Please use your shipping address as your billing address for now.",
      );
      return;
    }

    if (loadingRates) {
      setCheckoutError("Please wait while currency rates load.");
      return;
    }

    setIsSubmitting(true);
    setCheckoutError("");

    try {
      // STEP 1: SAVE CUSTOMER INFORMATION
      const customerResponse = await fetch(`${API_URL}/customers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          first_name: formData.firstName.trim(),
          last_name: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          country: formData.country,
        }),
      });

      const customerData = await customerResponse.json();

      if (!customerResponse.ok || !customerData.success) {
        throw new Error(
          customerData.message || "Unable to save customer information.",
        );
      }

      // STEP 2: CREATE ORDER
      const orderResponse = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_id: customerData.customer.id,
          email: formData.email.trim(),
          currency,

          shipping_address: [formData.address.trim(), formData.apartment.trim()]
            .filter(Boolean)
            .join(", "),

          shipping_city: formData.city.trim(),
          shipping_state: null,
          shipping_postal_code: formData.postalCode.trim(),
          shipping_country: formData.country,

          items: cart.map((item) => ({
            product_id: Number(item.product_id ?? item.id),
            quantity: Number(item.quantity),
          })),
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(orderData.message || "Unable to create your order.");
      }

      // STEP 3: INITIALIZE FLUTTERWAVE PAYMENT
      const paymentResponse = await fetch(`${API_URL}/payments/initialize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          order_id: orderData.order.id,
          payment_method: paymentMethod,
        }),
      });

      const paymentData = await paymentResponse.json();

      if (!paymentResponse.ok || !paymentData.success) {
        throw new Error(paymentData.message || "Unable to initialize payment.");
      }

      if (!paymentData.checkout_url) {
        throw new Error("The payment gateway did not return a checkout link.");
      }

      // STEP 4: REDIRECT TO SECURE FLUTTERWAVE CHECKOUT
      window.location.assign(paymentData.checkout_url);
    } catch (error) {
      console.error("Shop Express checkout error:", error);

      setCheckoutError(
        error.message || "Something went wrong. Please try again.",
      );

      setIsSubmitting(false);
    }
  };

  if (!cart.length) {
    return (
      <main className="checkout-empty">
        <ShoppingBag size={45} strokeWidth={1.4} />

        <h1>Your bag is empty</h1>

        <p>Add something you love before proceeding to checkout.</p>

        <Link to="/shop">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <header className="checkout-header">
        <Link to="/" className="checkout-logo">
          SHOP<span>EXPRESS</span>
          <i>.</i>
        </Link>

        <div className="checkout-secure-label">
          <LockKeyhole size={16} />
          <span>Secure Checkout</span>
        </div>
      </header>

      <div className="checkout-layout">
        {/* LEFT: CHECKOUT FORM */}

        <section className="checkout-form-section">
          <form onSubmit={handleSubmit}>
            <div className="checkout-section-heading">
              <h1>Checkout</h1>
              <p>Complete your details to place your order.</p>
            </div>

            <div className="checkout-field-heading">
              <h2>Contact Information</h2>
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-email">Email address</label>
              <input
                id="checkout-email"
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <label className="checkout-checkbox">
              <input type="checkbox" defaultChecked />
              <span>Send me order updates and delivery notifications.</span>
            </label>

            <div className="checkout-field-heading delivery-heading">
              <h2>Delivery Information</h2>
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-country">Country / Region</label>
              <select
                id="checkout-country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              >
                <option value="">Select country / region</option>
                <option value="Nigeria">Nigeria</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Australia">Australia</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="checkout-two-columns">
              <div className="checkout-field">
                <label htmlFor="checkout-firstname">First name</label>
                <input
                  id="checkout-firstname"
                  type="text"
                  name="firstName"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-lastname">Last name</label>
                <input
                  id="checkout-lastname"
                  type="text"
                  name="lastName"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-address">Address</label>
              <input
                id="checkout-address"
                type="text"
                name="address"
                placeholder="Street address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-apartment">
                Apartment, suite, etc. (optional)
              </label>
              <input
                id="checkout-apartment"
                type="text"
                name="apartment"
                placeholder="Apartment, suite, etc."
                value={formData.apartment}
                onChange={handleChange}
              />
            </div>

            <div className="checkout-two-columns">
              <div className="checkout-field">
                <label htmlFor="checkout-city">City</label>
                <input
                  id="checkout-city"
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-postal">Postal code</label>
                <input
                  id="checkout-postal"
                  type="text"
                  name="postalCode"
                  placeholder="Postal code"
                  value={formData.postalCode}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="checkout-field">
              <label htmlFor="checkout-phone">Phone number</label>
              <input
                id="checkout-phone"
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-shipping">
              <h2>Shipping Method</h2>

              <div className="checkout-shipping-option">
                <div>
                  <Truck size={19} />

                  <div>
                    <strong>Tracked Delivery</strong>
                    <span>Estimated 3–4 weeks after dispatch</span>
                  </div>
                </div>

                <strong>{loadingRates ? "..." : formatPrice(shipping)}</strong>
              </div>
            </div>

            <section className="checkout-payment">
              <h2>Payment Method</h2>

              <p>Choose your preferred secure payment method.</p>

              <div className="checkout-payment-options">
                <button
                  type="button"
                  className={paymentMethod === "flutterwave" ? "selected" : ""}
                  onClick={() => {
                    setPaymentMethod("flutterwave");
                    setCheckoutError("");
                  }}
                >
                  <span className="payment-option-icon flutterwave-icon">
                    F
                  </span>
                  <strong>Flutterwave</strong>
                </button>

                <button
                  type="button"
                  className={paymentMethod === "paypal" ? "selected" : ""}
                  onClick={() => {
                    setPaymentMethod("paypal");
                    setCheckoutError("");
                  }}
                >
                  <span className="payment-option-icon paypal-icon">P</span>
                  <strong>PayPal</strong>
                </button>

                <button
                  type="button"
                  className={paymentMethod === "card" ? "selected" : ""}
                  onClick={() => {
                    setPaymentMethod("card");
                    setCheckoutError("");
                  }}
                >
                  <span className="payment-option-icon card-icon">▤</span>
                  <strong>Card</strong>
                </button>
              </div>

              <div className="checkout-payment-note">
                {paymentMethod === "flutterwave" &&
                  "Pay securely through Flutterwave. Available payment options will be displayed on the secure payment page."}

                {paymentMethod === "paypal" &&
                  "PayPal checkout is not connected yet."}

                {paymentMethod === "card" &&
                  "Your card details will be entered securely on the Flutterwave payment page."}
              </div>
            </section>

            <label className="checkout-checkbox billing-checkbox">
              <input
                type="checkbox"
                checked={sameBillingAddress}
                onChange={(e) => setSameBillingAddress(e.target.checked)}
              />
              <span>Use shipping address as billing address</span>
            </label>

            {!sameBillingAddress && (
              <p className="checkout-billing-note">
                A separate billing address must be collected before payment.
              </p>
            )}

            <div className="checkout-security">
              <LockKeyhole size={21} />

              <div>
                <h3>Secure Checkout</h3>
                <p>
                  Your order information is handled securely. Payment details
                  are processed by the selected payment provider.
                </p>
              </div>
            </div>

            {checkoutError && (
              <p className="checkout-error" role="alert">
                {checkoutError}
              </p>
            )}

            <button
              type="submit"
              className="checkout-submit"
              disabled={isSubmitting || loadingRates}
            >
              {isSubmitting
                ? "Preparing Secure Payment..."
                : "Continue to Payment"}
            </button>

            <p className="checkout-terms">
              By placing your order, you agree to our{" "}
              <Link to="/terms">Terms of Service</Link> and{" "}
              <Link to="/privacy-policy">Privacy Policy</Link>.
            </p>
          </form>
        </section>

        {/* RIGHT: ORDER SUMMARY */}

        <aside className="checkout-summary">
          <div className="checkout-summary-inner">
            <h2>Your Order</h2>

            <div className="checkout-summary-items">
              {cart.map((item) => (
                <div className="checkout-summary-item" key={item.id}>
                  <div className="checkout-item-image">
                    <img src={item.image} alt={item.name} />

                    <span>{item.quantity}</span>
                  </div>

                  <div className="checkout-item-details">
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <strong>
                    {loadingRates
                      ? "..."
                      : formatPrice(item.price * item.quantity)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-summary-divider"></div>

            <div className="checkout-summary-row">
              <span>Subtotal</span>
              <strong>{loadingRates ? "..." : formatPrice(subtotal)}</strong>
            </div>

            <div className="checkout-summary-row">
              <span>Shipping</span>
              <strong>{loadingRates ? "..." : formatPrice(shipping)}</strong>
            </div>

            <div className="checkout-summary-divider"></div>

            <div className="checkout-total">
              <span>Total</span>
              <strong>{loadingRates ? "..." : formatPrice(total)}</strong>
            </div>

            <div className="checkout-delivery-note">
              <Truck size={18} />

              <p>
                Your delivery tracking details will be provided once your order
                has been shipped.
              </p>
            </div>

            <Link to="/cart" className="checkout-edit-cart">
              Return to cart
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Checkout;
