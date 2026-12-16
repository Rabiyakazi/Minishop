
import { useEffect, useState } from "react";
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import {
  getCartItems,
  updateCartQuantity,
  removeFromCart,
  getCartTotal,
} from "../api/cartApi";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const loadCart = async () => {
    setCart(await getCartItems());
    setTotal(await getCartTotal());
  };

  useEffect(() => {
    loadCart();
  }, []);

  const changeQuantity = async (id, quantity) => {
    await updateCartQuantity(id, quantity);
    await loadCart();
    window.dispatchEvent(new Event("cart-updated"));
  };

  const removeItem = async (id) => {
    await removeFromCart(id);
    await loadCart();
    window.dispatchEvent(new Event("cart-updated"));
  };

  return (
    <main className="inner-page">
      <div className="page-heading">
        <span className="eyebrow">YOUR SHOPPING BAG</span>
        <h1>Shopping Cart</h1>
        <p>Review your selected products.</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={48} />
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <Link to="/" className="hero-button">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <strong>₹{item.price.toLocaleString("en-IN")}</strong>

                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        changeQuantity(item.id, item.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        changeQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                  aria-label="Remove product"
                >
                  <Trash2 size={19} />
                </button>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-line">
              <span>Subtotal</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <div className="summary-line">
              <span>Delivery</span>
              <strong className="free-text">FREE</strong>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() =>
                alert("Checkout feature will be added later!")
              }
            >
              Proceed to Checkout
            </button>

            <Link to="/" className="continue-link">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}
