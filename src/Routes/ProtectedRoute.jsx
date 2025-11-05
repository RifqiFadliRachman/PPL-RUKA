import React from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "../Hooks/Auth/useAuth";
import { PageLoader } from "../Components/Elements/Common/Loading";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const location = useLocation();
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return <PageLoader message="Memuat..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Jika ada role yang diizinkan, cek apakah user memiliki role tersebut
  if (allowedRoles.length > 0 && user?.role?.name) {
    const hasPermission = allowedRoles.includes(user.role.name);

    if (!hasPermission) {
      // Redirect berdasarkan role
      if (user.role.name === "Pengelola Wisata") {
        return <Navigate to="/DashboardPengelola" replace />;
      }
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
