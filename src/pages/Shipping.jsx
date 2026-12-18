import { Link } from "react-router-dom";
import { Truck, Clock, PackageCheck, MapPin } from "lucide-react";
import "./Shipping.css";

const Shipping = () => {
  return (
    <main className="shipping-page">
      <section className="shipping-hero">
        <div className="shipping-hero-icon">
          <Truck size={30} />
        </div>

        <span className="shipping-eyebrow">SHOP EXPRESS SUPPORT</span>
        <h1>Shipping Information</h1>
        <p>
          Everything you need to know about order processing, shipping and
          delivery.
        </p>
      </section>

      <section className="shipping-content">
        <div className="shipping-highlight">
          <Clock size={28} />
          <div>
            <span>Estimated Delivery Time</span>
            <h2>3–4 Weeks</h2>
            <p>
              Orders are estimated to arrive within 21–30 days after they have
              been shipped.
            </p>
          </div>
        </div>

        <div className="shipping-section">
          <div className="shipping-section-icon">
            <PackageCheck size={21} />
          </div>
          <div>
            <h2>Order Processing</h2>
            <p>
              Once your order is placed, it will be processed and prepared for
              shipment. Processing times may vary depending on product
              availability and order requirements.
            </p>
          </div>
        </div>

        <div className="shipping-section">
          <div className="shipping-section-icon">
            <Truck size={21} />
          </div>
          <div>
            <h2>Shipping and Delivery</h2>
            <p>
              After your order has been shipped, delivery is estimated to take
              approximately 21–30 days. Delivery times may vary depending on
              your destination, shipping conditions and other circumstances
              beyond our control.
            </p>
          </div>
        </div>

        <div className="shipping-section">
          <div className="shipping-section-icon">
            <MapPin size={21} />
          </div>
          <div>
            <h2>Delivery Address</h2>
            <p>
              Please ensure that your shipping address and contact details are
              correct when placing your order. Incorrect or incomplete
              information may cause delivery delays.
            </p>
          </div>
        </div>

        <div className="shipping-section">
          <div className="shipping-section-icon">
            <Clock size={21} />
          </div>
          <div>
            <h2>Delivery Delays</h2>
            <p>
              Although we aim to meet the estimated delivery timeframe, delays
              may occur due to customs clearance, courier operations, weather
              conditions or other unforeseen circumstances.
            </p>
          </div>
        </div>

        <div className="shipping-contact">
          <h2>Need Help With Your Order?</h2>
          <p>
            If you have questions about shipping or delivery, our support team
            is happy to assist.
          </p>

          <a href="mailto:softeraas1@outlook.com">Contact Customer Support</a>
        </div>

        <div className="shipping-back">
          <Link to="/">← Back to Home</Link>
        </div>
      </section>
    </main>
  );
};

export default Shipping;
