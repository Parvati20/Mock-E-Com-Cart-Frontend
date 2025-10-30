import React from "react";

function Navbar({ search, setSearch }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "linear-gradient(90deg, #0072ff, #00c6ff)",
        color: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2 style={{ fontWeight: "600" }}>🛒 Mock E-Com</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px 15px",
          borderRadius: "20px",
          border: "none",
          outline: "none",
          width: "250px",
          fontSize: "14px",
        }}
      />
    </nav>
  );
}

export default Navbar;
