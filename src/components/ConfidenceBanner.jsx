import { Link } from "react-router-dom";
import { ShieldCheck, Check } from "lucide-react";
import "./ConfidenceBanner.css";

const ConfidenceBanner = () => {
  return (
    <section className="confidence-banner">
      <div className="confidence-wave confidence-wave-top">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0,35 C180,5 300,55 500,35 C720,10 850,20 1050,30 C1220,40 1340,10 1440,30 L1440,0 L0,0 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="confidence-content">
        <div className="confidence-icon">
          <ShieldCheck size={38} strokeWidth={1.8} />
        </div>

        <h2>60-Day Money-Back Guarantee</h2>

        <p>
          Enjoy your purchase for 60 days. If you're not satisfied, return it in
          its original condition for a full refund. See our Refund Policy for
          details.
        </p>

        <Link to="/shop" className="confidence-button">
          Shop With Confidence
        </Link>

        <div className="confidence-benefits">
          <span>
            <Check size={16} strokeWidth={3} />
            100% Satisfaction
          </span>

          <span>
            <Check size={16} strokeWidth={3} />
            Free Shipping
          </span>
        </div>
      </div>

      <div className="confidence-wave confidence-wave-bottom">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0,35 C180,65 300,15 500,35 C720,60 850,50 1050,40 C1220,30 1340,60 1440,40 L1440,70 L0,70 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
};

export default ConfidenceBanner;
