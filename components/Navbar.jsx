import React from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        •Game Insight
      </Link>

      <NavLink to="/" end className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}>
        HOME
      </NavLink>
      <NavLink to="/about" className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}>
        ABOUT
      </NavLink>
      <NavLink to="/guest" className={({ isActive }) => "navbar-link" + (isActive ? " active" : "")}>
        COMMUNITY
      </NavLink>
    </nav>
  );
}

export default Navbar;
