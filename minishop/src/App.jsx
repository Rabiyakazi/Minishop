
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
      </Routes>

      <footer className="footer">
        <h3>MiniShop.</h3>
        <p>Little things. Beautiful choices.</p>
        <span>© 2026 MiniShop. Practice Project.</span>
      </footer>
    </BrowserRouter>
  );
}

export default App;
