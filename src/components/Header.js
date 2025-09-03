import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <nav className="header">
      <div className="logo">
        <span style={{ color: "white" }}>West London Giants</span>
      </div>
      <div className="nav-links">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/products" className="nav-link">Players</NavLink>
        <NavLink to="/cart" className="nav-link">History</NavLink>
        <NavLink to="/help" className="nav-link">Trophies</NavLink>
      </div>
    </nav>
  );
}

export default Header;
