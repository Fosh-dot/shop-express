import { Globe2, CreditCard, PackageCheck, Headset } from "lucide-react";

import "./WhyShopUs.css";

const benefits = [
  {
    icon: <Globe2 />,
    title: "Shop Globally",
    description:
      "Enjoy a shopping experience designed for customers worldwide.",
  },
  {
    icon: <CreditCard />,
    title: "Easy Checkout",
    description: "A simple and convenient checkout experience.",
  },
  {
    icon: <PackageCheck />,
    title: "Order Tracking",
    description: "Keep up with your order from dispatch to delivery.",
  },
  {
    icon: <Headset />,
    title: "Customer Support",
    description: "Get assistance whenever you need help with your order.",
  },
];

const WhyShopUs = () => {
  return (
    <section className="why-shop-section">
      <div className="why-shop-heading">
        <span>THE SHOP EXPRESS EXPERIENCE</span>
        <h2>Shopping Made Simple.</h2>
        <p>
          Everything you need for a smooth and convenient online shopping
          experience.
        </p>
      </div>

      <div className="benefits-grid">
        {benefits.map((benefit, index) => (
          <div className="benefit-card" key={index}>
            <div className="benefit-icon">{benefit.icon}</div>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyShopUs;
