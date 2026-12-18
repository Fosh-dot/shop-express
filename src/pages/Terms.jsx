import { Link } from "react-router-dom";
import {
  FileText,
  ShoppingBag,
  CreditCard,
  Truck,
  ShieldCheck,
} from "lucide-react";
import "./Terms.css";

const Terms = () => {
  return (
    <main className="terms-page">
      <section className="terms-hero">
        <div className="terms-hero-icon">
          <FileText size={30} />
        </div>

        <span className="terms-eyebrow">SHOP EXPRESS</span>
        <h1>Terms of Service</h1>
        <p>
          Please read these terms before using our website or placing an order.
        </p>
      </section>

      <section className="terms-content">
        <p className="terms-intro">
          Welcome to Shop Express. By accessing our website or making a
          purchase, you agree to the following terms and conditions.
        </p>

        <div className="terms-section">
          <div className="terms-section-icon">
            <ShoppingBag size={21} />
          </div>
          <div>
            <h2>1. Use of Our Website</h2>
            <p>
              You agree to use Shop Express for lawful purposes only. You must
              provide accurate information when creating orders and must not
              misuse or interfere with the website.
            </p>
          </div>
        </div>

        <div className="terms-section">
          <div className="terms-section-icon">
            <FileText size={21} />
          </div>
          <div>
            <h2>2. Products and Pricing</h2>
            <p>
              We aim to ensure that product descriptions, images and prices are
              accurate. However, errors may occasionally occur. Prices may be
              updated without prior notice. Product availability is subject to
              change.
            </p>
          </div>
        </div>

        <div className="terms-section">
          <div className="terms-section-icon">
            <CreditCard size={21} />
          </div>
          <div>
            <h2>3. Orders and Payments</h2>
            <p>
              Orders are subject to acceptance and product availability.
              Payments must be completed through the payment options provided
              during checkout. An order confirmation does not guarantee
              acceptance if an issue with payment or availability arises.
            </p>
          </div>
        </div>

        <div className="terms-section">
          <div className="terms-section-icon">
            <Truck size={21} />
          </div>
          <div>
            <h2>4. Shipping and Delivery</h2>
            <p>
              Estimated delivery is 21–30 days after an order has been shipped.
              Delivery times may vary depending on location, shipping conditions
              and other circumstances. Please refer to our Shipping Information
              page for more details.
            </p>
            <Link to="/shipping" className="terms-inline-link">
              View Shipping Information →
            </Link>
          </div>
        </div>

        <div className="terms-section">
          <div className="terms-section-icon">
            <ShieldCheck size={21} />
          </div>
          <div>
            <h2>5. Returns and Refunds</h2>
            <p>
              Returns and refunds are handled according to our Refund Policy.
              Please review the policy before making a purchase.
            </p>
            <Link to="/refund-policy" className="terms-inline-link">
              View Refund Policy →
            </Link>
          </div>
        </div>

        <div className="terms-section">
          <div className="terms-section-icon">
            <FileText size={21} />
          </div>
          <div>
            <h2>6. Limitation of Responsibility</h2>
            <p>
              Shop Express is not responsible for delays or interruptions caused
              by circumstances beyond our reasonable control, including courier
              delays, customs procedures and unexpected shipping disruptions.
            </p>
          </div>
        </div>

        <div className="terms-section">
          <div className="terms-section-icon">
            <FileText size={21} />
          </div>
          <div>
            <h2>7. Changes to These Terms</h2>
            <p>
              We may update these Terms of Service when necessary. Any changes
              will be published on this page. Continued use of our website means
              you accept the updated terms.
            </p>
          </div>
        </div>

        <div className="terms-contact">
          <h2>Questions About Our Terms?</h2>
          <p>
            If you need clarification about these terms, please contact our
            customer support team.
          </p>
          <a href="mailto:softeraas1@outlook.com">Contact Customer Support</a>
        </div>

        <div className="terms-back">
          <Link to="/">← Back to Home</Link>
        </div>
      </section>
    </main>
  );
};

export default Terms;
