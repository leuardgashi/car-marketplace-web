// Utility functions for role management
export const mapRoleIdToRole = (roleId) => {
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

export const mapRoleToRoleId = (role) => {
  switch (role) {
    case 1:
      return "admin";
    case 2:
      return "user";
    case 3:
      return "dealer";
    default:
      return null;
  }
};

export const getRoleDisplayName = (role) => {
  switch (role) {
    case "admin":
      return "Administrator";
    case "user":
      return "User";
    case "dealer":
      return "Dealer";
    case "guest":
      return "Guest";
    default:
      return "Unknown";
  }
};

export const getRoleBadgeClass = (role) => {
  switch (role) {
    case "admin":
      return "admin-badge";
    case "user":
      return "user-badge";
    case "dealer":
      return "dealer-badge";
    case "guest":
      return "guest-badge";
    default:
      return "guest-badge";
  }
};
