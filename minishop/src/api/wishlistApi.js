
const WISHLIST_KEY = "minishop_wishlist";

const getStoredWishlist = () => {
  return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
};

// 1. GET WISHLIST
export const getWishlist = async () => {
  return getStoredWishlist();
};

// 2. ADD TO WISHLIST
export const addToWishlist = async (product) => {
  const wishlist = getStoredWishlist();

  const exists = wishlist.some(
    (item) => item.id === product.id
  );

  if (exists) {
    return { success: false, message: "Already in wishlist" };
  }

  wishlist.push(product);

  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));

  return { success: true, data: wishlist };
};

// 3. REMOVE FROM WISHLIST
export const removeFromWishlist = async (id) => {
  const wishlist = getStoredWishlist();

  const updatedWishlist = wishlist.filter(
    (item) => item.id !== Number(id)
  );

  localStorage.setItem(
    WISHLIST_KEY,
    JSON.stringify(updatedWishlist)
  );

  return { success: true, data: updatedWishlist };
};
