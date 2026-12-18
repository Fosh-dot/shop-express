import { useMemo, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { SlidersHorizontal, Search, ShoppingCart, Check } from "lucide-react";

import { useCurrency } from "../context/useCurrency";
import { addToCart } from "../utils/cart";

import "./Collections.css";

// PRODUCT IMAGES
import cardioImage from "../assets/actiongame2.jpeg";
import hoverShotImage from "../assets/hovershot1.jpeg";
import lumbeaseImage from "../assets/lumber1.jpeg";
import massageImage from "../assets/massage1.jpeg";
import bouncingBallImage from "../assets/bouncingball1.jpeg";
import nintendoImage from "../assets/gameshare1.jpeg";
import swimmingImage from "../assets/swimming1.jpeg";
import bulletImage from "../assets/bullet1.jpeg";

// PRODUCT 9 IMAGES
import mirrorImage from "../assets/mirror1.jpeg";

import grand1 from "../assets/grand1.jpeg";

import solar1 from "../assets/solar1.jpeg";

// ALL SHOP EXPRESS PRODUCTS
// All prices are stored in USD.
const products = [
  {
    id: 1,
    name: "Cardio Projector",
    price: 108,
    image: cardioImage,
    route: "/products/cardio-projector",
    available: true,
  },
  {
    id: 2,
    name: "HoverShot Target Game",
    price: 35,
    image: hoverShotImage,
    route: "/products/hovershot-target-game",
    available: true,
  },
  {
    id: 3,
    name: "Lumbease Essential Support Belt",
    price: 153,
    image: lumbeaseImage,
    route: "/products/lumbease-essential-support-belt",
    available: true,
  },
  {
    id: 4,
    name: "Soothing Massage Therapy",
    price: 62,
    image: massageImage,
    route: "/products/soothing-massage-therapy",
    available: true,
  },
  {
    id: 5,
    name: "Interactive Bouncing Ball",
    price: 12,
    image: bouncingBallImage,
    route: "/products/interactive-bouncing-ball",
    available: true,
  },
  {
    id: 6,
    name: "Nintendo Switch",
    price: 250,
    image: nintendoImage,
    route: "/products/nintendo-switch",
    available: true,
  },
  {
    id: 7,
    name: "Asiwo Electric Swimming Kickboard",
    price: 175,
    image: swimmingImage,
    route: "/products/asiwo-electric-swimming-kickboard",
    available: true,
  },
  {
    id: 8,
    name: "Automatic Gatling Blasting Toy Foam Blaster",
    price: 50,
    image: bulletImage,
    route: "/products/automatic-gatling-blasting-toy-foam-blaster",
    available: true,
  },
  {
    id: 9,
    name: "Day and Night Anti-Glare Visor",
    price: 20,
    image: mirrorImage,
    route: "/products/day-and-night-anti-glare-visor",
    available: true,
  },
  {
    id: 10,
    name: "Grand Theft Auto V (PS5)",
    price: 50,
    image: grand1,
    route: "/products/grand-theft-auto-v-ps5",
    available: true,
  },
  {
    id: 11,
    name: "Bang Alert",
    price: 15,
    image: solar1,
    route: "/products/bang-alert",
    available: true,
  },
];

const Collections = () => {
  const [sortBy, setSortBy] = useState("default");
  const [availability, setAvailability] = useState("all");
  const [showFilter, setShowFilter] = useState(false);
  const [addedProductId, setAddedProductId] = useState(null);

  const feedbackTimer = useRef(null);

  const { formatPrice, loadingRates, rates } = useCurrency();

  // CLEAR FEEDBACK TIMER WHEN COMPONENT UNMOUNTS
  useEffect(() => {
    return () => {
      if (feedbackTimer.current) {
        clearTimeout(feedbackTimer.current);
      }
    };
  }, []);

  // FILTER AND SORT PRODUCTS
  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (availability === "available") {
        return product.available;
      }

      if (availability === "sold-out") {
        return !product.available;
      }

      return true;
    });

    switch (sortBy) {
      case "az":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "za":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;

      case "low-high":
        filtered.sort((a, b) => a.price - b.price);
        break;

      case "high-low":
        filtered.sort((a, b) => b.price - a.price);
        break;

      default:
        break;
    }

    return filtered;
  }, [availability, sortBy]);

  // DISPLAY CONVERTED PRICE
  const displayPrice = (price) => {
    if (loadingRates) {
      return "Loading price...";
    }

    if (!rates) {
      return "Price unavailable";
    }

    return formatPrice(price);
  };

  // ADD PRODUCT TO CART
  const handleAddToCart = (product) => {
    const added = addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      route: product.route,
      quantity: 1,
    });

    if (added) {
      setAddedProductId(product.id);

      if (feedbackTimer.current) {
        clearTimeout(feedbackTimer.current);
      }

      feedbackTimer.current = setTimeout(() => {
        setAddedProductId(null);
        feedbackTimer.current = null;
      }, 2000);
    }
  };

  return (
    <main className="collections-page">
      {/* PAGE HEADING */}
      <div className="collections-heading">
        <h1>Products</h1>
      </div>

      {/* FILTER AND SORTING */}
      <div className="collections-toolbar">
        <div className="collection-filter">
          <button
            className="filter-toggle"
            onClick={() => setShowFilter((previous) => !previous)}
            aria-expanded={showFilter}
          >
            <SlidersHorizontal size={16} />
            Filter
          </button>

          <button
            className="availability-toggle"
            onClick={() => setShowFilter((previous) => !previous)}
            aria-expanded={showFilter}
          >
            Availability <span>⌄</span>
          </button>

          {showFilter && (
            <div className="filter-dropdown">
              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "all"}
                  onChange={() => setAvailability("all")}
                />
                All products
              </label>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "available"}
                  onChange={() => setAvailability("available")}
                />
                In stock
              </label>

              <label>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === "sold-out"}
                  onChange={() => setAvailability("sold-out")}
                />
                Sold out
              </label>
            </div>
          )}
        </div>

        <div className="collection-sorting">
          <label htmlFor="sort-products">Sort by:</label>

          <select
            id="sort-products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Featured</option>
            <option value="az">Alphabetically, A–Z</option>
            <option value="za">Alphabetically, Z–A</option>
            <option value="low-high">Price, low to high</option>
            <option value="high-low">Price, high to low</option>
          </select>

          <span className="product-count">
            {filteredProducts.length} products
          </span>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <section className="collection-grid">
        {filteredProducts.map((product) => (
          <article className="collection-card" key={product.id}>
            <div className="collection-image">
              <Link to={product.route}>
                <img src={product.image} alt={product.name} loading="lazy" />
              </Link>

              {!product.available && (
                <span className="sold-out-label">Sold out</span>
              )}

              <Link
                to={product.route}
                className="quick-view-button"
                aria-label={`View ${product.name}`}
              >
                <Search size={19} />
              </Link>
            </div>

            <div className="collection-product-info">
              <Link to={product.route} className="collection-product-link">
                <h3>{product.name}</h3>
              </Link>

              <p aria-live="polite">{displayPrice(product.price)}</p>

              <button
                className={`add-to-cart-btn ${
                  addedProductId === product.id ? "added" : ""
                }`}
                onClick={() => handleAddToCart(product)}
                disabled={!product.available}
                aria-live="polite"
              >
                {addedProductId === product.id ? (
                  <>
                    <Check size={17} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={17} />
                    {product.available ? "Add to Cart" : "Sold Out"}
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* EMPTY STATE */}
      {filteredProducts.length === 0 && (
        <div className="empty-collection">
          <p>No products found.</p>
        </div>
      )}
    </main>
  );
};

export default Collections;
