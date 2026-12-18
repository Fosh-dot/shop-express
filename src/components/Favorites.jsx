import { Link } from "react-router-dom";
import { useCurrency } from "../context/useCurrency";

import hoverShotImage from "../assets/hovershot1.jpeg";
import nintendoImage from "../assets/gameshare1.jpeg";

import "./Favorites.css";

const favorites = [
  {
    id: 2,
    name: "HoverShot Target Game",
    price: 35,
    image: hoverShotImage,
    route: "/products/hovershot-target-game",
    description: "Bring exciting interactive play into your home.",
  },
  {
    id: 6,
    name: "Nintendo Switch",
    price: 250,
    image: nintendoImage,
    route: "/products/nintendo-switch",
    description: "Discover entertainment and gaming in one experience.",
  },
];

const Favorites = () => {
  const { formatPrice, loadingRates } = useCurrency();

  return (
    <section className="favorites-section">
      <div className="favorites-heading">
        <h2>Our Favorites</h2>
        <p>Explore some of our customers' favorite picks.</p>
      </div>

      <div className="favorites-grid">
        {favorites.map((product) => (
          <article className="favorite-card" key={product.id}>
            <Link
              to={product.route}
              className="favorite-image-link"
              aria-label={`View ${product.name}`}
            >
              <div className="favorite-image">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
            </Link>

            <div className="favorite-info">
              <div className="favorite-product-details">
                <div>
                  <Link to={product.route} className="favorite-product-name">
                    <h3>{product.name}</h3>
                  </Link>

                  <p className="favorite-description">{product.description}</p>
                </div>

                <span className="favorite-price">
                  {loadingRates ? "Loading..." : formatPrice(product.price)}
                </span>
              </div>

              <Link to={product.route} className="favorite-shop-link">
                VIEW PRODUCT <span>↗</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Favorites;
