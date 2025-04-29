import React, { useEffect, useRef } from 'react';
import { useAuth } from '../features/auth/hooks/use-auth-adminlogin';
import { useAuthUser } from '../features/auth/hooks/user-hook';
import LoadingSpinner from '../common/components/loading-spinner';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  const { isAuthChecking } = useAuthUser();
  const location = useLocation();
  const previousPath = useRef(null); // Track the previous path

  // Save the current route to localStorage only if it changes
  useEffect(() => {
    if (isAuthenticated && location.pathname !== previousPath.current) {
      localStorage.setItem('lastVisitedPage', location.pathname);
      previousPath.current = location.pathname; // Update the previous path
    }
  }, [isAuthenticated, location.pathname]);

  // Show loading spinner while checking authentication
  if (isAuthChecking) {
    return <LoadingSpinner />;
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }} // Pass the current location for redirection after login
      />
    );
  }

  // Render the protected route content
  return <Outlet />;
};

export default ProtectedRoute;