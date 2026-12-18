import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingBag, Menu, X } from "lucide-react";

import { useCurrency } from "../context/useCurrency";
import { getCartCount } from "../utils/cart";

import "./Header.css";

const Header = () => {
  const { currencies, currency, changeCurrency } = useCurrency();

  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(getCartCount);

  useEffect(() => {
    const handleCartUpdate = () => {
      setCartCount(getCartCount());
    };

    window.addEventListener("shopExpressCartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("shopExpressCartUpdated", handleCartUpdate);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement-bar">
        <span>THOUGHTFULLY CURATED FINDS</span>
        <span className="announcement-divider">✦</span>
        <span>SHOP WITH US, WHEREVER YOU ARE</span>
      </div>

      <header className="site-header">
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          className={`header-nav ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/shop" onClick={closeMenu}>
            Collections
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          <NavLink to="/track-order" onClick={closeMenu}>
            Track Order
          </NavLink>
        </nav>

        <Link
          to="/"
          className="brand-logo"
          aria-label="Shop Express Home"
          onClick={closeMenu}
        >
          <span className="brand-main">SHOP</span>
          <span className="brand-accent">EXPRESS</span>
          <span className="brand-dot">.</span>
        </Link>

        <div className="header-actions">
          <button
            className="header-icon search-button"
            aria-label="Search products"
            type="button"
          >
            <Search size={20} strokeWidth={1.7} />
          </button>

          <div className="currency-wrapper">
            <select
              className="currency-selector"
              value={currency}
              onChange={(e) => changeCurrency(e.target.value)}
              aria-label="Select currency"
            >
              {currencies.length > 0 ? (
                currencies.map((item) => (
                  <option key={item.currency_code} value={item.currency_code}>
                    {item.currency_code}
                  </option>
                ))
              ) : (
                <option value="USD">USD</option>
              )}
            </select>
          </div>

          <Link
            to="/cart"
            className="header-icon cart-header-link"
            aria-label={`Shopping bag, ${cartCount} items`}
          >
            <ShoppingBag size={21} strokeWidth={1.7} />

            <span className="cart-label">Cart</span>

            {cartCount > 0 && (
              <span className="cart-count-badge">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
        </div>
      </header>
    </>
  );
};

export default Header;
