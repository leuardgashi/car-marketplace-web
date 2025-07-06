import { useAuth } from "../contexts/AuthContext";

const RoleBasedComponent = ({
  allowedRoles = [],
  requiredPermission = null,
  fallback = null,
  children,
}) => {
  const { role, permissions, isAuthenticated } = useAuth();

  // Check if user has required role
  const hasRequiredRole =
    allowedRoles.length === 0 || allowedRoles.includes(role);

  // Check if user has required permission
  const hasRequiredPermission =
    !requiredPermission || permissions[requiredPermission];

  // For guest-only content
  if (allowedRoles.includes("guest") && isAuthenticated) {
    return fallback;
  }

  if (hasRequiredRole && hasRequiredPermission) {
    return children;
  }

  return fallback;
};

export default RoleBasedComponent;
