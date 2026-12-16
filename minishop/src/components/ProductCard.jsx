
import { useState } from "react";
import { ShoppingCart, Heart, Check } from "lucide-react";

import { addToCart } from "../api/cartApi";
import { addToWishlist } from "../api/wishlistApi";

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAddToCart = async () => {
    const result = await addToCart(product);

    if (result.success) {
      setAdded(true);
      window.dispatchEvent(new Event("cart-updated"));
      setTimeout(() => setAdded(false), 1500);
    }
  };

  const handleWishlist = async () => {
    const result = await addToWishlist(product);

    if (result.success) {
      setLiked(true);
    } else {
      setLiked(false);
    }

    window.dispatchEvent(new Event("wishlist-updated"));
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <button
          className={`wishlist-btn ${liked ? "liked" : ""}`}
          onClick={handleWishlist}
          aria-label="Add to wishlist"
        >
          <Heart size={19} fill={liked ? "currentColor" : "none"} />
        </button>

        <span className="product-category">
          {product.category}
        </span>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">
          <strong>₹{product.price.toLocaleString("en-IN")}</strong>

          <button
            className={`add-cart-btn ${added ? "added" : ""}`}
            onClick={handleAddToCart}
          >
            {added ? <Check size={17} /> : <ShoppingCart size={17} />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
