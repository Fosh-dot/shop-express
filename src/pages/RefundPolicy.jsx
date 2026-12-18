import { Link } from "react-router-dom";
import { RotateCcw, ShieldCheck, Mail, ArrowLeft } from "lucide-react";
import "./PolicyPage.css";

const RefundPolicy = () => {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <Link to="/" className="policy-back-link">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <header className="policy-header">
          <span className="policy-eyebrow">CUSTOMER SUPPORT</span>
          <h1>Refund Policy</h1>
          <p>
            Your satisfaction matters to us. Shop with confidence knowing we've
            made our returns process straightforward.
          </p>
        </header>

        <section className="policy-guarantee">
          <div className="policy-guarantee-icon">
            <RotateCcw size={28} />
          </div>
          <div>
            <span>SHOP WITH CONFIDENCE</span>
            <h2>60-Day Money-Back Guarantee</h2>
            <p>
              You may request a return within 60 days of receiving your order,
              subject to the conditions below.
            </p>
          </div>
        </section>

        <div className="policy-content">
          <section className="policy-section">
            <h2>01. Eligibility for Returns</h2>
            <p>
              To qualify for a return, your request must be submitted within 60
              days of receiving your order.
            </p>
            <ul>
              <li>Products must be in their original condition.</li>
              <li>
                Original packaging and accessories should be included where
                applicable.
              </li>
              <li>
                Products must not show damage caused by misuse or improper
                handling.
              </li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>02. Damaged or Incorrect Items</h2>
            <p>
              If your order arrives damaged, defective or different from what
              you purchased, contact us with your order details and a
              description of the issue. Photos may be requested to help us
              assess your request.
            </p>
          </section>

          <section className="policy-section">
            <h2>03. Refund Process</h2>
            <p>
              Once your returned product has been received and inspected, we'll
              notify you of the outcome.
            </p>
            <p>
              Approved refunds will be issued to the original payment method.
              The time it takes for the funds to appear depends on your payment
              provider or financial institution.
            </p>
          </section>

          <section className="policy-section">
            <h2>04. Order Cancellations</h2>
            <p>
              If you need to cancel an order, contact us as soon as possible.
              Cancellation may not be possible once an order has been shipped.
            </p>
          </section>

          <section className="policy-section">
            <h2>05. Return Requests</h2>
            <p>
              Please contact our customer support team before sending any
              product back. We'll provide guidance on the return process and
              applicable arrangements.
            </p>
          </section>
        </div>

        <section className="policy-contact">
          <div className="policy-contact-icon">
            <Mail size={23} />
          </div>
          <div>
            <h2>Need Help With a Return?</h2>
            <p>Our support team is here to help.</p>
            <a href="mailto:softeraas1@outlook.com">softeraas1@outlook.com</a>
          </div>
        </section>

        <div className="policy-footer-note">
          <ShieldCheck size={17} />
          <span>Thank you for shopping with Shop Express.</span>
        </div>
      </div>
    </main>
  );
};

export default RefundPolicy;
