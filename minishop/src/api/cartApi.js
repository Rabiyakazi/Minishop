
const CART_KEY = "minishop_cart";

const getStoredCart = () => {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
};

const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

// 1. GET CART ITEMS
export const getCartItems = async () => {
  return getStoredCart();
};

// 2. ADD TO CART
export const addToCart = async (product) => {
  const cart = getStoredCart();

  const existingItem = cart.find(
    (item) => item.id === product.id
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);

  return { success: true, data: cart };
};

// 3. UPDATE QUANTITY
export const updateCartQuantity = async (id, quantity) => {
  const cart = getStoredCart();

  const item = cart.find((p) => p.id === Number(id));

  if (!item) {
    return { success: false, message: "Item not found" };
  }

  if (quantity <= 0) {
    return removeFromCart(id);
  }

  item.quantity = quantity;
  saveCart(cart);

  return { success: true, data: cart };
};

// 4. REMOVE FROM CART
export const removeFromCart = async (id) => {
  const cart = getStoredCart();

  const updatedCart = cart.filter(
    (item) => item.id !== Number(id)
  );

  saveCart(updatedCart);

  return { success: true, data: updatedCart };
};

// 5. CLEAR CART
export const clearCart = async () => {
  saveCart([]);
  return { success: true, message: "Cart cleared" };
};

// 6. GET CART TOTAL
export const getCartTotal = async () => {
  const cart = getStoredCart();

  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};
