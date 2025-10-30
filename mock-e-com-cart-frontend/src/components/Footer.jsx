import React from "react";

function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(90deg, #0072ff, #00c6ff)",
        color: "white",
        textAlign: "center",
        padding: "20px 0",
        marginTop: "50px",
        animation: "gradientShift 5s infinite alternate",
      }}
    >
      <p>© {new Date().getFullYear()} Mock E-Com | Built with 💙 by Parvati</p>
    </footer>
  );
}

export default Footer;
