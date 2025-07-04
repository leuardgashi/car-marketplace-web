"use client";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const Unauthorized = () => {
  const { isAuthenticated, role } = useAuth();

  return (
    <div>
      <h1>Unauthorized Page</h1>
    </div>
  );
};

export default Unauthorized;
