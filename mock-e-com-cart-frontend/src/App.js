import React, { useEffect, useState } from "react";
import axios from "axios";
import Home from "./pages/Home";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [] });

  // 🧾 Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "https://mock-e-com-cart-backend-arp2.onrender.com/api/products"
      );
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // 🛒 Fetch cart data
  const fetchCart = async () => {
    try {
      const res = await axios.get(
        "https://mock-e-com-cart-backend-arp2.onrender.com/api/cart"
      );
      setCart(res.data || { items: [] });
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  // ➕ Add to cart
  const addToCart = async (productId) => {
    try {
      await axios.post(
        "https://mock-e-com-cart-backend-arp2.onrender.com/api/cart/add",
        { productId }
      );
      alert("✅ Product added to cart!");
      fetchCart();
    } catch (err) {
      console.error("Add to cart error:", err);
      alert("Error adding to cart");
    }
  };

  // ❌ Remove from cart
  const removeFromCart = async (productId) => {
    try {
      await axios.delete(
        `https://mock-e-com-cart-backend-arp2.onrender.com/api/cart/remove/${productId}`
      );
      alert("🗑️ Product removed from cart!");
      fetchCart();
    } catch (err) {
      console.error("Remove from cart error:", err);
      alert("Error removing item");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  return (
    <div style={{ fontFamily: "Poppins, sans-serif", background: "#f4f5f7" }}>
      <Home
        products={products}
        cart={cart}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}

export default App;
