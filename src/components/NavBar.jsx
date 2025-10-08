// src/components/NavBar.jsx
import React from "react";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "10px 20px", backgroundColor: "#eee" }}>
      <Link to="/" style={{ textDecoration: "none", color: "black" }}>
        <h2>Mi Tienda</h2>
      </Link>

      <div style={{ display: "flex", alignItems: "center" }}>
        <Link to="/categoria/ropa" style={{ margin: "0 10px" }}>Ropa</Link>
        <Link to="/categoria/calzado" style={{ margin: "0 10px" }}>Calzado</Link>
        <Link to="/categoria/accesorios" style={{ margin: "0 10px" }}>Accesorios</Link>
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
