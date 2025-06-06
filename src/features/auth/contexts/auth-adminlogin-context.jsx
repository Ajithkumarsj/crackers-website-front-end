import React, { createContext, useState, useEffect } from 'react';
import {
  loginAdmin,
  checkAuthStatus,
  initializeAuth,
  logoutAdmin,
  changeAdminPassword,
} from '../services/auth-service-adminlogin';
import Swal from 'sweetalert2';
import { fetchCompanies } from '../../../features/app-settings/services/app-settings-service';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Header data state
  const [headerData, setHeaderData] = useState({
    companyName: '',
    logoSrc: null,
  });

  const getAllHeaders = async () => {
    try {
      const data = await fetchCompanies();
      const header = Array.isArray(data) ? data[0] : data;

      if (header && typeof header === 'object') {
        setHeaderData({
          companyName: header.title || '',
          logoSrc: header.logo || null,
        });
      }
    } catch (err) {
      console.error('Failed to fetch header data:', err);
    }
  };

  useEffect(() => {
    getAllHeaders();
  }, []);

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is already logged in
  useEffect(() => {
    const verifyAuth = async () => {
      setIsAuthChecking(true);
      try {
        const hasToken = initializeAuth();

        if (!hasToken) {
          setIsAuthenticated(false);
          setUser(null);
          setIsAuthChecking(false);
          return;
        }

        const response = await checkAuthStatus();

        if (response && response.success) {
          setIsAuthenticated(true);
          setUser(response.user);
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (err) {
        console.error('Auth verification error:', err.message);
        setIsAuthenticated(false);
        setUser(null);
        setError(err.message);
      } finally {
        setIsAuthChecking(false);
      }
    };

    verifyAuth();
  }, []);

  // Toggle password visibility
  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  // Validate login form
  const validateForm = () => {
    let formErrors = {};
    let isValid = true;

    if (!email) {
      formErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      formErrors.email = 'Email is invalid';
      isValid = false;
    }

    if (!password) {
      formErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      formErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(formErrors);
    return isValid;
  };

  // Handle login
  const handleLogin = async (e) => {
    if (e) e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await loginAdmin(email, password);

      if (response && response.success) {
        if (response.user) {
          localStorage.setItem('adminUser', JSON.stringify(response.user));
        }

        setUser(response.user);
        setIsAuthenticated(true);

        Swal.fire({
          icon: 'success',
          title: 'Login Successful',
          text: `Welcome ${response.role === 'superadmin' ? 'Super Admin' : 'Admin'} to Merit Crackers Admin Panel`,
          timer: 2000,
          confirmButtonText: 'Continue',
          confirmButtonColor: '#3085d6',
          showConfirmButton: true,
        });

        setEmail('');
        setPassword('');
        setErrors({});
      } else {
        throw new Error('Login response did not indicate success');
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message || 'Invalid credentials. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
    setUser(null);

    Swal.fire({
      icon: 'success',
      title: 'Logged Out',
      text: 'You have been successfully logged out',
      timer: 2000,
      showConfirmButton: false,
    });
  };

  // ✅ Handle admin password change
  const handleChangeAdminPassword = async (adminId, oldPassword, newPassword, confirmPassword) => {
    try {
      const payload = {
        old_password: oldPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      };

      const result = await changeAdminPassword(adminId, payload);

      Swal.fire({
        icon: 'success',
        title: 'Password Changed',
        text: result.message || 'Your password has been updated successfully.',
        timer: 2000,
        showConfirmButton: false,
      });

      return result;
    } catch (error) {
      console.error('Password change failed:', error.message);

      Swal.fire({
        icon: 'error',
        title: 'Password Change Failed',
        text: error.message || 'Unable to change password. Please try again.',
      });

      throw error;
    }
  };

  // Context value
  const authContextValue = {
    // Form state
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    toggleShowPassword,
    isLoading,
    errors,

    // Authentication state
    isAuthenticated,
    user,
    setUser,
    isAuthChecking,
    error,

    // Methods
    handleLogin,
    handleLogout,
    validateForm,
    handleChangeAdminPassword,
    headerData,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {!isAuthChecking && children}
    </AuthContext.Provider>
  );
};
