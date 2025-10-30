// src/components/Cart.jsx
import React from "react";

function Cart({ cart, removeFromCart }) {
  return (
    <div style={{ textAlign: "center" }}>
      {cart.items?.length === 0 ? (
        <p>Cart is empty 🛒</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {cart.items.map((item, i) => (
            <div
              key={i}
              style={{
                background: "#f8f9fa",
                borderRadius: "10px",
                padding: "15px",
                width: "200px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={item.productId?.image}
                alt={item.productId?.name}
                width="100"
                height="100"
                style={{ objectFit: "contain", borderRadius: "8px" }}
              />
              <h4>{item.productId?.name}</h4>
              <p>₹{item.productId?.price}</p>
              <button
                onClick={() => removeFromCart(item.productId?._id)}
                style={{
                  background: "#ff4b5c",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                ❌ Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;

