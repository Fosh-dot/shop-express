import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ShoppingCart,
} from "lucide-react";

import { getCart, updateCartQuantity, removeFromCart } from "../utils/cart";

import { useCurrency } from "../context/useCurrency";
import "./Cart.css";

const Cart = () => {
  // Load saved cart during state initialization
  const [cartItems, setCartItems] = useState(getCart);

  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  // Listen for cart updates
  useEffect(() => {
    const handleCartUpdate = () => {
      setCartItems(getCart());
    };

    window.addEventListener("shopExpressCartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("shopExpressCartUpdated", handleCartUpdate);
    };
  }, []);

  // Increase quantity
  const increaseQuantity = (id, quantity) => {
    updateCartQuantity(id, quantity + 1);
  };

  // Decrease quantity
  const decreaseQuantity = (id, quantity) => {
    if (quantity > 1) {
      updateCartQuantity(id, quantity - 1);
    }
  };

  // Remove product
  const handleRemove = (id) => {
    removeFromCart(id);
  };

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0,
  );

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <ShoppingBag size={42} />
          </div>

          <h1>Your Cart Is Empty</h1>

          <p>
            Looks like you haven't added anything to your shopping cart yet.
          </p>

          <Link to="/shop" className="continue-shopping-btn">
            <ShoppingCart size={18} />
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-heading">
          <div>
            <h1>Shopping Cart</h1>

            <p>
              You have {cartItems.length}{" "}
              {cartItems.length === 1 ? "product" : "products"} in your cart.
            </p>
          </div>

          <Link to="/shop" className="back-to-shop">
            <ArrowLeft size={17} />
            Continue Shopping
          </Link>
        </div>

        <div className="cart-layout">
          <div className="cart-items-section">
            <div className="cart-table-heading">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>

            {cartItems.map((item) => {
              const quantity = Number(item.quantity || 1);
              const itemTotal = Number(item.price || 0) * quantity;

              return (
                <div className="cart-item" key={item.id}>
                  <div className="cart-product">
                    <div className="cart-product-image">
                      <img src={item.image} alt={item.name} />
                    </div>

                    <div className="cart-product-details">
                      <h3>{item.name}</h3>

                      <button
                        className="remove-mobile"
                        onClick={() => handleRemove(item.id)}
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="cart-price">
                    {formatPrice(Number(item.price || 0))}
                  </div>

                  <div className="quantity-control">
                    <button
                      onClick={() => decreaseQuantity(item.id, quantity)}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>

                    <span>{quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id, quantity)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="cart-item-total">
                    <strong>{formatPrice(itemTotal)}</strong>

                    <button
                      className="remove-desktop"
                      onClick={() => handleRemove(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Estimated Total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <div className="cart-security">
              <ShoppingBag size={17} />
              <span>Secure shopping experience</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
