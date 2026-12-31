import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const location = useLocation();
  
  if (!token) {
    // Redirect to Login preserving requested page in state
    return <Navigate to="/Login" state={{ from: location.pathname }} replace />;
  }

  return children;
};

export default PrivateRoute;