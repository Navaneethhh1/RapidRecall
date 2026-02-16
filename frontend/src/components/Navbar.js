import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiPlusCircle, FiZap, FiBookOpen } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <FiZap className="brand-icon" />
          <span className="brand-text">RapidRecall</span>
        </Link>

        <div className="navbar-links">
          <Link
            to="/"
            className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
          >
            <FiHome className="nav-icon" />
            <span>Home</span>
          </Link>
          <Link
            to="/study"
            className={`nav-link ${location.pathname === "/study" ? "active" : ""}`}
          >
            <FiBookOpen className="nav-icon" />
            <span>Study</span>
          </Link>
          <Link
            to="/create"
            className={`nav-link nav-link-create ${
              location.pathname === "/create" ? "active" : ""
            }`}
          >
            <FiPlusCircle className="nav-icon" />
            <span>Create Card</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
