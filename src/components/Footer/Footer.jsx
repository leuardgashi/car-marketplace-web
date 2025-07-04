import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../assets/images/carLogo.png";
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
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
              <path
                d="M17 2.1v3.2c0 .3.2.7.7.7h2.1v3.2h-2.8c-.7 0-1.2.5-1.2 1.2v2.1h3.6l-.5 3.2h-3.1v8.5h-3.2v-8.5h-2.1v-3.2h2.1v-2.1c0-2.1 1.4-3.2 3.2-3.2h2.1z"
                fill="#da1010"
              />
            </svg>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="footer-icon"
          >
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
              <path
                d="M22.46 5.92c-.8.36-1.67.6-2.58.71a4.48 4.48 0 0 0 1.97-2.48 8.93 8.93 0 0 1-2.83 1.08A4.48 4.48 0 0 0 12 9.5c0 .35.04.7.1 1.03A12.7 12.7 0 0 1 3.1 5.1a4.48 4.48 0 0 0 1.39 5.98c-.7-.02-1.36-.21-1.94-.53v.05c0 2.2 1.56 4.03 3.64 4.45-.38.1-.78.16-1.2.16-.29 0-.57-.03-.84-.08.57 1.8 2.23 3.1 4.2 3.14A9 9 0 0 1 2 20.29c-.3 0-.6-.02-.89-.06A12.7 12.7 0 0 0 8.29 22c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.36-.02-.54.8-.58 1.5-1.3 2.05-2.13z"
                fill="#da1010"
              />
            </svg>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="footer-icon"
          >
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
              <circle
                cx="12"
                cy="12"
                r="3.2"
                stroke="#da1010"
                strokeWidth="2"
              />
              <rect
                x="2.5"
                y="2.5"
                width="19"
                height="19"
                rx="5.5"
                stroke="#da1010"
                strokeWidth="2"
              />
              <circle cx="17.5" cy="6.5" r="1" fill="#da1010" />
            </svg>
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
