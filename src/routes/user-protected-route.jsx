import React, { useEffect, useRef } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthUser } from '../features/auth/hooks/user-hook';
import LoadingSpinner from '../common/components/loading-spinner';

const ProtectedUserRoute = () => {
  const { isAuthenticated, isAuthChecking } = useAuthUser();
  const location = useLocation();
  const previousPath = useRef(null);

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
        to="/"
        replace
        state={{ from: location.pathname }} // Pass the current location for redirection after login
      />
    );
  }

  // Render child routes if authenticated
  return <Outlet />;
};

export default ProtectedUserRoute;