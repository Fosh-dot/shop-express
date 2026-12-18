import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { useCurrency } from "../context/useCurrency";

import cardioVideo from "../assets/actiongame1.mp4";

import "./Hero.css";

const Hero = () => {
  const { formatPrice, loadingRates } = useCurrency();

  return (
    <section className="home-hero">
      <video
        className="home-hero-video"
        src={cardioVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <div className="home-hero-overlay"></div>

      <div className="home-hero-content">
        <div className="hero-eyebrow">
          <span className="hero-eyebrow-line"></span>
          <span>THE ART OF EVERYDAY DISCOVERY</span>
        </div>

        <h1>
          Turn Playtime
          <br />
          Into <span>Active Fun.</span>
        </h1>

        <p className="hero-description">
          Discover a new way to bring entertainment, movement and unforgettable
          moments into your home with Cardio Projector.
        </p>

        <div className="hero-product-price">
          <span>DISCOVER CARDIO PROJECTOR</span>

          <strong>
            {loadingRates ? "Loading price..." : formatPrice(108)}
          </strong>
        </div>

        <div className="hero-actions">
          <Link to="/products/cardio-projector" className="home-hero-button">
            Explore Product
            <ArrowRight size={17} />
          </Link>

          <Link to="/shop" className="hero-secondary-button">
            Discover Collections
          </Link>
        </div>
      </div>

      <div className="hero-bottom-label">
        <span>SHOP EXPRESS</span>
        <span>DISCOVER MORE. LIVE BETTER.</span>
      </div>
    </section>
  );
};

export default Hero;
