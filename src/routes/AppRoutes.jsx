import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout/MainLayout";
import ProtectedRoute from "../components/ProtectedRoute";

// Pages
import Home from "../pages/Home/Home";
import Login from "../features/Auth/Login/Login";
import Register from "../features/Auth/Register/Register";
import CarList from "../features/Cars/CarList/CarList";
import CarDetails from "../features/Cars/CarDetails/CarDetails";
import AddCar from "../features/Cars/AddCar/AddCar";
import EditCar from "../features/Cars/EditCar/EditCar";
import DealerList from "../features/Dealers/DealerList/DealerList";
import DealerDetails from "../features/Dealers/DealerDetails/DealerDetails";
import UserProfile from "../features/Users/UserProfile/UserProfile";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import DealerDashboard from "../pages/Dealer/DealerDashboard";
import Unauthorized from "../pages/Unauthorized/Unauthorized";
import NotFound from "../pages/NotFound/NotFound";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/"
        element={
          <MainLayout>
            <Home />
          </MainLayout>
        }
      />
      <Route
        path="/cars"
        element={
          <MainLayout>
            <CarList />
          </MainLayout>
        }
      />
      <Route
        path="/cars/:id"
        element={
          <MainLayout>
            <CarDetails />
          </MainLayout>
        }
      />
      <Route
        path="/dealers"
        element={
          <MainLayout>
            <DealerList />
          </MainLayout>
        }
      />
      <Route
        path="/dealers/:id"
        element={
          <MainLayout>
            <DealerDetails />
          </MainLayout>
        }
      />

      {/* Auth routes (guest only) */}
      <Route
        path="/login"
        element={
          <ProtectedRoute requiredRole="guest" fallbackPath="/">
            <MainLayout>
              <Login />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/register"
        element={
          <ProtectedRoute requiredRole="guest" fallbackPath="/">
            <MainLayout>
              <Register />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* User routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute requiredRole="user">
            <MainLayout>
              <UserProfile />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/favorites"
        element={
          <ProtectedRoute requiredPermission="canFavoriteListings">
            <MainLayout>
              <div>My Favorites</div>
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-listings"
        element={
          <ProtectedRoute requiredPermission="canCreateListings">
            <MainLayout>
              <div>My Listings</div>
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Car management routes */}
      <Route
        path="/cars/add"
        element={
          <ProtectedRoute requiredPermission="canCreateListings">
            <MainLayout>
              <AddCar />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/cars/:id/edit"
        element={
          <ProtectedRoute requiredPermission="canCreateListings">
            <MainLayout>
              <EditCar />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Dealer routes */}
      <Route
        path="/dealer/dashboard"
        element={
          <ProtectedRoute requiredPermission="canManageDealership">
            <MainLayout>
              <DealerDashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute requiredPermission="canAccessAdminDashboard">
            <MainLayout>
              <AdminDashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Error routes */}
      <Route
        path="/unauthorized"
        element={
          <MainLayout>
            <Unauthorized />
          </MainLayout>
        }
      />
      <Route
        path="*"
        element={
          <MainLayout>
            <NotFound />
          </MainLayout>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
