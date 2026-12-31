import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ user, children }) => {
  const token = localStorage.getItem("token");
  const location = useLocation();
  const isAuth = user || Boolean(token);
  
  return isAuth ? (
    children
  ) : (
    <Navigate to="/Login" state={{ from: location.pathname }} replace />
  );
};

export default ProtectedRoute;
