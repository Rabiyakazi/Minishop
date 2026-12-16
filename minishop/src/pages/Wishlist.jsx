
import { useEffect, useState } from "react";
import { Heart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import { getWishlist, removeFromWishlist } from "../api/wishlistApi";
import { addToCart } from "../api/cartApi";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const loadWishlist = async () => {
    setWishlist(await getWishlist());
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const removeItem = async (id) => {
    await removeFromWishlist(id);
    await loadWishlist();
    window.dispatchEvent(new Event("wishlist-updated"));
  };

  const moveToCart = async (product) => {
    await addToCart(product);
    await removeFromWishlist(product.id);
    await loadWishlist();

    window.dispatchEvent(new Event("cart-updated"));
  };

  return (
    <main className="inner-page">
      <div className="page-heading">
        <span className="eyebrow">YOUR FAVOURITES</span>
        <h1>My Wishlist <Heart size={27} color="#FF806B" /></h1>
        <p>All the products you love, in one place.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-cart">
          <Heart size={48} />
          <h2>Your wishlist is empty</h2>
          <p>Save your favourite products here.</p>
          <Link to="/" className="hero-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-info">
                <span className="eyebrow">{product.category}</span>
                <h3>{product.name}</h3>
                <strong>
                  ₹{product.price.toLocaleString("en-IN")}
                </strong>

                <div className="wishlist-actions">
                  <button
                    className="add-cart-btn"
                    onClick={() => moveToCart(product)}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(product.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
