
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ShoppingBag, Heart, ShoppingCart } from "lucide-react";
import { getCartItems } from "../api/cartApi";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const loadCart = async () => {
      const cart = await getCartItems();
      setCartCount(
        cart.reduce((total, item) => total + item.quantity, 0)
      );
    };

    loadCart();

    window.addEventListener("cart-updated", loadCart);

    return () => {
      window.removeEventListener("cart-updated", loadCart);
    };
  }, [location]);

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">
          <ShoppingBag size={23} />
        </span>
        Mini<span>Shop.</span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/wishlist">Wishlist</NavLink>
      </nav>

      <Link to="/cart" className="cart-link">
        <ShoppingCart size={21} />
        <span>Cart</span>
        <span className="cart-count">{cartCount}</span>
      </Link>
    </header>
  );
}
