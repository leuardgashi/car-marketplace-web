import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import Logo from "../../assets/images/carLogo.png";
import "./Navbar.css";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/cars", label: "Cars" },
  { to: "/dealers", label: "Dealers" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, role, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar glassy-navbar">
      <div className="navbar-logo">
        <Link to="/">
          <img src={Logo} alt="Car Marketplace Logo" className="logo-img" />
          <span className="brand-name">CarMarket</span>
        </Link>
      </div>
      <div className={`navbar-links ${isOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={location.pathname === link.to ? "active-link" : ""}
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        {role === "admin" && (
          <Link
            to="/admin/dashboard"
            className={
              location.pathname === "/admin/dashboard" ? "active-link" : ""
            }
          >
            Admin
          </Link>
        )}
        {role === "dealer" && (
          <Link
            to="/dealer/dashboard"
            className={
              location.pathname === "/dealer/dashboard" ? "active-link" : ""
            }
          >
            Dealer Dashboard
          </Link>
        )}
        {isAuthenticated ? (
          <>
            <Link
              to="/profile"
              className={location.pathname === "/profile" ? "active-link" : ""}
            >
              Profile
            </Link>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className={location.pathname === "/login" ? "active-link" : ""}
          >
            Login
          </Link>
        )}
      </div>
      <div
        className={`menu-toggle ${isOpen ? "open" : ""}`}
        onClick={toggleMenu}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
};

export default Navbar;
