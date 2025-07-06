"use client";
import { Link } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import "./Unauthorized.css";
import { useAuth } from "../../contexts/AuthContext";

const Unauthorized = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="unauth-container">
      <div className="unauth-card animate-pop">
        <div className="unauth-icon animate-bounce">
          <FiLock size={54} color="#da1010" />
        </div>
        <h1>Unauthorized</h1>
        <p>You do not have permission to view this page.</p>
        {isAuthenticated ? (
          <Link to="/" className="unauth-btn">
            Go Home
          </Link>
        ) : (
          <Link to="/login" className="unauth-btn">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Unauthorized;
