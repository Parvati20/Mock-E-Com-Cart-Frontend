import React, { useState } from "react";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";
import Footer from "../components/Footer";

function Home({ products, cart, addToCart, removeFromCart }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />
      <section style={{ padding: "30px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🛍️ Products</h2>
        <ProductList products={filteredProducts} addToCart={addToCart} />
      </section>

      <section style={{ padding: "30px", background: "#fff" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🛒 Your Cart</h2>
        <Cart cart={cart} removeFromCart={removeFromCart} />
      </section>

      <Footer />
    </div>
  );
}

export default Home;
