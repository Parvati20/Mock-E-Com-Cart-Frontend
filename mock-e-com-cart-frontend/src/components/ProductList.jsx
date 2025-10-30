import React from "react";

function ProductList({ products, addToCart }) {
  if (products.length === 0)
    return <p style={{ textAlign: "center" }}>No products found 🔍</p>;

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "25px",
        justifyContent: "center",
      }}
    >
      {products.map((p) => (
        <div
          key={p._id}
          style={{
            background: "#fff",
            borderRadius: "10px",
            padding: "15px",
            width: "220px",
            textAlign: "center",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            transition: "transform 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <img
            src={p.image}
            alt={p.name}
            width="150"
            height="150"
            style={{ objectFit: "contain", borderRadius: "8px" }}
          />
          <h4>{p.name}</h4>
          <p style={{ color: "#0072ff", fontWeight: "bold" }}>₹{p.price}</p>
          <button
            onClick={() => addToCart(p._id)}
            style={{
              background: "#00c6ff",
              color: "white",
              border: "none",
              padding: "10px 15px",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "background 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0072ff")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#00c6ff")}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
