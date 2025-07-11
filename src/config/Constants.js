// API Configuration
export const API_CONFIG = {
  BASE_URL: "http://192.168.200.250:8888/api",
  TIMEOUT: 10000, // 10 seconds
  RETRY_ATTEMPTS: 3,
};

// API Endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: "/Auth/Login",
  REGISTER: "/Auth/Register",
  VERIFY: "/Auth/Verify",
  LOGOUT: "/Auth/Logout",
  REFRESH: "/Auth/Refresh",

  // User endpoints
  USER_PROFILE: "/Users/Profile",
  UPDATE_PROFILE: "/Users/Profile",
  GET_USER: "/Users",

  // Car endpoints
  CARS: "/Cars",
  CAR_DETAILS: "/Cars",
  ADD_CAR: "/Cars",
  UPDATE_CAR: "/Cars",
  DELETE_CAR: "/Cars",
  MY_LISTINGS: "/Cars/MyListings",
  FAVORITE_CAR: "/Cars/Favorite",

  // Dealer endpoints
  DEALERS: "/Dealers",
  DEALER_STATS: "/Dealers/Stats",
  DEALER_LISTINGS: "/Dealers/Listings",

  // Admin endpoints
  ADMIN_DASHBOARD: "/Admin/Dashboard",
  ADMIN_USERS: "/Admin/Users",
  ADMIN_LISTINGS: "/Admin/Listings",
  ADMIN_DEALERS: "/Admin/Dealers",
  ADMIN_REVIEWS: "/Admin/Reviews",
};

// Role Configuration
export const ROLES = {
  ADMIN: "admin",
  USER: "user",
  DEALER: "dealer",
  GUEST: "guest",
};

export const ROLE_IDS = {
  ADMIN: 1,
  USER: 2,
  DEALER: 3,
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  SERVER_ERROR: "Server error. Please try again later.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  VALIDATION_ERROR: "Please check your input and try again.",
  GENERIC_ERROR: "Something went wrong. Please try again.",
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: "Login successful!",
  LOGOUT_SUCCESS: "Logout successful!",
  PROFILE_UPDATED: "Profile updated successfully!",
  CAR_ADDED: "Car listing added successfully!",
  CAR_UPDATED: "Car listing updated successfully!",
  CAR_DELETED: "Car listing deleted successfully!",
};
