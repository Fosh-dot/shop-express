import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* SMOOTH FOOTER TRANSITION */}
      <div className="footer-wave" aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 48 C220 105 420 5 700 42 C980 80 1190 105 1440 30 L1440 120 L0 120 Z"
            fill="#172642"
          />
        </svg>
      </div>

      {/* FOOTER CONTENT */}
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            SHOP<span>EXPRESS</span>
          </Link>

          <p>
            Your world of shopping, made simple. Discover exciting products and
            enjoy a convenient shopping experience wherever you are.
          </p>
        </div>

        <div className="footer-support">
          <h3>Customer Support</h3>
          <Link to="/contact">Contact Us</Link>
          <Link to="/track-order">Track Your Order</Link>
          <Link to="/shipping">Shipping Information</Link>
          <Link to="/refund-policy">Refund Policy</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>

      <div className="footer-divider"></div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <div className="footer-payments">
          <span className="payment-flutterwave">Flutterwave</span>

          <a
            href="https://paypal.me/ZoekateW"
            target="_blank"
            rel="noopener noreferrer"
            className="payment-paypal"
          >
            PayPal
          </a>

          <span className="payment-visa">VISA</span>

          <span className="payment-mastercard">
            <i></i>
            <i></i>
          </span>
        </div>

        <p>© {new Date().getFullYear()} Shop Express. All rights reserved.</p>

        <div className="footer-legal">
          <Link to="/terms">Terms of Service</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
