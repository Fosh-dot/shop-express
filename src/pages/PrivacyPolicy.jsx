import { Link } from "react-router-dom";
import { ShieldCheck, LockKeyhole, Mail, ArrowLeft } from "lucide-react";
import "./PolicyPage.css";

const PrivacyPolicy = () => {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <Link to="/" className="policy-back-link">
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <header className="policy-header">
          <span className="policy-eyebrow">YOUR PRIVACY MATTERS</span>
          <h1>Privacy Policy</h1>
          <p>
            We respect your privacy and are committed to protecting the
            information you share when shopping with Shop Express.
          </p>
          <span className="policy-updated">
            Last updated: December 18, 2026
          </span>
        </header>

        <section className="policy-guarantee">
          <div className="policy-guarantee-icon">
            <LockKeyhole size={28} />
          </div>
          <div>
            <span>YOUR INFORMATION IS IMPORTANT</span>
            <h2>Your Privacy, Our Responsibility</h2>
            <p>
              We use your information only for legitimate business purposes,
              including processing and delivering orders.
            </p>
          </div>
        </section>

        <div className="policy-content">
          <section className="policy-section">
            <h2>01. Information We Collect</h2>
            <p>When you use our website or place an order, we may collect:</p>
            <ul>
              <li>Your name and email address.</li>
              <li>Your phone number.</li>
              <li>Your billing and shipping address.</li>
              <li>Your order and purchase information.</li>
              <li>Payment transaction details.</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>02. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Process and deliver your orders.</li>
              <li>Confirm payments and provide order updates.</li>
              <li>Respond to customer enquiries.</li>
              <li>Improve our website and shopping experience.</li>
              <li>Help prevent fraudulent transactions.</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>03. Payment Security</h2>
            <p>
              Payments are processed through third-party payment providers,
              including Flutterwave.
            </p>
            <p>
              Shop Express does not directly collect or store your full payment
              card details. Payment information is handled by the relevant
              payment provider.
            </p>
          </section>

          <section className="policy-section">
            <h2>04. Sharing Your Information</h2>
            <p>
              We do not sell your personal information. We may share necessary
              information with trusted service providers involved in payment
              processing, website hosting, order fulfilment and delivery.
            </p>
          </section>

          <section className="policy-section">
            <h2>05. Data Protection</h2>
            <p>
              We take reasonable steps to protect your personal information
              against unauthorised access, misuse, loss or disclosure.
            </p>
            <p>
              We retain personal information only for as long as reasonably
              necessary for the purposes described in this policy or as required
              by law.
            </p>
          </section>

          <section className="policy-section">
            <h2>06. Your Privacy Rights</h2>
            <p>
              You may contact us to request access to your personal information,
              correct inaccurate details or request deletion where applicable.
            </p>
            <p>
              You may also raise concerns about how your information is handled.
            </p>
          </section>

          <section className="policy-section">
            <h2>07. Cookies</h2>
            <p>
              Our website may use essential cookies or similar technologies to
              support website functionality and improve your browsing
              experience.
            </p>
          </section>

          <section className="policy-section">
            <h2>08. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy when necessary. Any changes will
              be published on this page.
            </p>
          </section>
        </div>

        <section className="policy-contact">
          <div className="policy-contact-icon">
            <Mail size={23} />
          </div>
          <div>
            <h2>Privacy Questions?</h2>
            <p>Contact us if you have concerns about your information.</p>
            <a href="mailto:softeraas1@outlook.com">softeraas1@outlook.com</a>
          </div>
        </section>

        <div className="policy-footer-note">
          <ShieldCheck size={17} />
          <span>Your trust means everything to Shop Express.</span>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
