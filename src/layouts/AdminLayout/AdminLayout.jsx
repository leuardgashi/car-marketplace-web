import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import RoleBasedComponent from "../../components/RoleBasedComponent";
import "./AdminLayout.css";

const AdminLayout = ({ children }) => {

  return (
    <div>
      <h1>AdminLayout</h1>
    </div>
  );
};

export default AdminLayout;
