import { useState } from "react";
import { PackageSearch, Truck } from "lucide-react";
import trackingImage from "../assets/track.png";
import "./Tracking.css";

const Tracking = () => {
  const [activeTab, setActiveTab] = useState("order");
  const [orderNumber, setOrderNumber] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "Your tracking details have been submitted. Live tracking will be available once the shipping service is connected.",
    );
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setMessage("");
  };

  return (
    <main className="tracking-page">
      <section
        className="tracking-hero"
        style={{ backgroundImage: `url(${trackingImage})` }}
      >
        <div className="tracking-overlay"></div>

        <div className="tracking-container">
          <div className="tracking-card">
            <div className="tracking-tabs">
              <button
                type="button"
                className={activeTab === "order" ? "active" : ""}
                onClick={() => switchTab("order")}
              >
                Order Number
              </button>

              <button
                type="button"
                className={activeTab === "tracking" ? "active" : ""}
                onClick={() => switchTab("tracking")}
              >
                Tracking Number
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {activeTab === "order" ? (
                <input
                  type="text"
                  placeholder="Order Number"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  required
                />
              ) : (
                <input
                  type="text"
                  placeholder="Tracking Number"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  required
                />
              )}

              <input
                type="text"
                placeholder="Email or Phone Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />

              <button type="submit" className="tracking-submit">
                <PackageSearch size={19} />
                Track Your Order
              </button>

              {message && (
                <p className="tracking-message" role="status">
                  {message}
                </p>
              )}
            </form>

            <div className="tracking-card-footer">
              <Truck size={15} />
              <span>SHOP EXPRESS ORDER TRACKING</span>
            </div>
          </div>

          <div className="tracking-caption">
            <span>SHOP EXPRESS</span>
            <h1>Your Order, Every Step of the Way.</h1>
            <p>
              Stay updated and follow your delivery journey with Shop Express.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Tracking;
