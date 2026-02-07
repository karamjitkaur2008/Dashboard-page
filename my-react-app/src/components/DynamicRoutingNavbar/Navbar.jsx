import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css"

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink 
        to="/" 
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Home
      </NavLink>

      <NavLink 
        to="/profile/karamjit" 
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Karamjit
      </NavLink>

      <NavLink 
        to="/profile/john" 
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        John
      </NavLink>

      <NavLink 
        to="/profile/aman" 
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Aman
      </NavLink>
    </nav>
  );
};

export default Navbar;
