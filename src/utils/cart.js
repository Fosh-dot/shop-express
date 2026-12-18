const CART_STORAGE_KEY = "shopExpressCart";

// GET ALL CART ITEMS
export const getCart = () => {
  try {
    const cart = localStorage.getItem(CART_STORAGE_KEY);
    const parsedCart = cart ? JSON.parse(cart) : [];

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error("Unable to retrieve cart:", error);
    return [];
  }
};

// SAVE CART
const saveCart = (cart) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));

    // Notify other components in the same browser tab
    window.dispatchEvent(new Event("shopExpressCartUpdated"));

    return true;
  } catch (error) {
    console.error("Unable to save cart:", error);
    return false;
  }
};

// ADD PRODUCT TO CART
export const addToCart = (product) => {
  if (!product || product.id === undefined || !product.name) {
    console.error("Invalid product supplied to cart.");
    return false;
  }

  const cart = getCart();

  const existingItem = cart.find(
    (item) => String(item.id) === String(product.id),
  );

  if (existingItem) {
    existingItem.quantity =
      Number(existingItem.quantity || 1) + Number(product.quantity || 1);
  } else {
    cart.push({
      ...product,
      quantity: Math.max(1, Number(product.quantity) || 1),
    });
  }

  return saveCart(cart);
};

// UPDATE PRODUCT QUANTITY
export const updateCartQuantity = (productId, quantity) => {
  const cart = getCart();

  const updatedCart = cart.map((item) =>
    String(item.id) === String(productId)
      ? { ...item, quantity: Math.max(1, Number(quantity) || 1) }
      : item,
  );

  return saveCart(updatedCart);
};

// REMOVE PRODUCT FROM CART
export const removeFromCart = (productId) => {
  const cart = getCart();

  const updatedCart = cart.filter(
    (item) => String(item.id) !== String(productId),
  );

  return saveCart(updatedCart);
};

// CLEAR ENTIRE CART
export const clearCart = () => {
  return saveCart([]);
};

// GET TOTAL NUMBER OF ITEMS
export const getCartCount = () => {
  return getCart().reduce(
    (total, item) => total + Number(item.quantity || 1),
    0,
  );
};

// GET CART SUBTOTAL IN USD
export const getCartSubtotal = () => {
  return getCart().reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0,
  );
};
