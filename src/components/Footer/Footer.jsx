import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/images/carLogo.png";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer glassy-footer">
      <div className="footer-main">
        <div className="footer-logo">
          <img
            src={Logo}
            alt="Car Marketplace Logo"
            className="footer-logo-img"
          />
          <span className="footer-brand">CarMarket</span>
        </div>
        <div className="footer-links">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="footer-icon"
          >
            <FaFacebook size={22} color="#da1010" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="footer-icon"
          >
            <FaTwitter size={22} color="#da1010" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="footer-icon"
          >
            <FaInstagram size={22} color="#da1010" />
          </a>
        </div>
      </div>
      <div className="footer-copyright">
        &copy; {new Date().getFullYear()} Car Marketplace. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
