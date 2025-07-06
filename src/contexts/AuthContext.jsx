import { createContext, useContext, useReducer, useEffect } from "react";
import api from "../services/Api";

const AuthContext = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  role: "guest", // 'admin', 'user', 'dealer', 'guest'
  dealerProfile: null,
  permissions: {
    canManageUsers: false,
    canManageListings: false,
    canCreateListings: false,
    canManageDealership: false,
    canAccessAdminDashboard: false,
    canFavoriteListings: false,
    canSubmitReviews: false,
  },
};

const authReducer = (state, action) => {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      const role = mapRoleIdToRole(action.payload.roleId);
      return {
        ...state,
        user: {
          id: action.payload.id,
          email: action.payload.email,
          roleId: action.payload.roleId,
        },
        isAuthenticated: true,
        isLoading: false,
        role: role,
        dealerProfile: action.payload.dealerProfile,
        permissions: calculatePermissions(
          action.payload.roleId,
          action.payload.dealerProfile
        ),
      };
    case "LOGOUT":
      return {
        ...initialState,
        isLoading: false,
        role: "guest",
        permissions: calculatePermissions("guest", null),
      };
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };
    case "UPDATE_DEALER_PROFILE":
      return {
        ...state,
        dealerProfile: action.payload,
        permissions: calculatePermissions(state.role, action.payload),
      };
    default:
      return state;
  }
};

const mapRoleIdToRole = (roleId) => {
  // Map roleId from backend to frontend role names
  switch (roleId) {
    case 1:
      return "admin";
    case 2:
      return "user";
    case 3:
      return "dealer";
    default:
      return "guest";
  }
};

const calculatePermissions = (roleId, dealerProfile) => {
  const role = mapRoleIdToRole(roleId);
  const permissions = {
    canManageUsers: false,
    canManageListings: false,
    canCreateListings: false,
    canManageDealership: false,
    canAccessAdminDashboard: false,
    canFavoriteListings: false,
    canSubmitReviews: false,
  };

  switch (role) {
    case "admin":
      return {
        canManageUsers: true,
        canManageListings: true,
        canCreateListings: true,
        canManageDealership: true,
        canAccessAdminDashboard: true,
        canFavoriteListings: true,
        canSubmitReviews: true,
      };
    case "user":
      permissions.canCreateListings = true;
      permissions.canFavoriteListings = true;
      permissions.canSubmitReviews = true;

      // If user has dealer profile, add dealer permissions
      if (dealerProfile) {
        permissions.canManageDealership = true;
      }
      return permissions;
    case "dealer":
      permissions.canCreateListings = true;
      permissions.canFavoriteListings = true;
      permissions.canSubmitReviews = true;
      permissions.canManageDealership = true;
      return permissions;
    case "guest":
    default:
      return permissions;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Check for existing session on app load
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (token) {
        // For now, we'll just validate the token exists
        // You can add a verify endpoint call here when available
        dispatch({ type: "SET_LOADING", payload: false });
      } else {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      localStorage.removeItem("authToken");
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const login = async (credentials) => {
    try {
      const response = await api.post("/Auth/Login", {
        email: credentials.email,
        password: credentials.password,
      });

      const data = response.data;

      if (data.success) {
        localStorage.setItem("authToken", data.token);

        dispatch({
          type: "LOGIN_SUCCESS",
          payload: {
            id: data.id,
            email: data.email,
            roleId: data.roleId,
            dealerProfile: null, // Will be fetched separately if needed
          },
        });

        return { success: true, message: data.message };
      } else {
        return { success: false, error: data.message };
      }
    } catch (error) {
      // Handle different types of errors
      if (error.response?.data?.message) {
        // Backend error with message
        return { success: false, error: error.response.data.message };
      } else if (error.response?.status === 404) {
        return { success: false, error: "Login endpoint not found" };
      } else if (error.response?.status >= 500) {
        return {
          success: false,
          error: "Server error. Please try again later.",
        };
      } else if (error.code === "ECONNREFUSED") {
        return {
          success: false,
          error:
            "Cannot connect to server. Please check if the server is running.",
        };
      } else {
        return { success: false, error: "Login failed. Please try again." };
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    dispatch({ type: "LOGOUT" });
  };

  const register = async (userData) => {
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        const data = await response.json();
        return { success: true, message: data.message };
      } else {
        const error = await response.json();
        return { success: false, error: error.message };
      }
    } catch (error) {
      return { success: false, error: "Registration failed" };
    }
  };

  const value = {
    ...state,
    login,
    logout,
    register,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
