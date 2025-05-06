import React, { createContext, useState, useEffect } from 'react';
import { loginAdmin, checkAuthStatus, initializeAuth, logoutAdmin } from '../services/auth-service-adminlogin';
import Swal from 'sweetalert2';

 import { fetchCompanies } from '../../../features/app-settings/services/app-settings-service';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Header data state
    const [headerData, setHeaderData] = useState({
        companyName: '',
        logoSrc: null
    });
    
    const getAllHeaders = async () => {
        try {
          const data = await fetchCompanies();
      
          // Assuming the latest/first company setting is what we want
          const header = Array.isArray(data) ? data[0] : data;
      
          if (header && typeof header === "object") {
            setHeaderData({
              companyName: header.title || '',
              logoSrc: header.logo || null
            });
          }
        } catch (err) {
          console.error("Failed to fetch header data:", err);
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
                // Initialize auth headers
                const hasToken = initializeAuth();
                
                if (!hasToken) {
                    console.log('No valid token found during verification');
                    setIsAuthenticated(false);
                    setUser(null);
                    setIsAuthChecking(false);
                    return;
                }
                
                console.log('Verifying authentication with backend');
                // Verify token with backend
                const response = await checkAuthStatus();
                
                if (response && response.success) {
                    console.log('Authentication verified successfully');
                    setIsAuthenticated(true);
                    setUser(response.user);
                } else {
                    console.log('Authentication verification failed');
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
        setShowPassword(prev => !prev);
    };

    // Validate form
    const validateForm = () => {
        let formErrors = {};
        let isValid = true;
        
        // Email validation
        if (!email) {
            formErrors.email = 'Email is required';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            formErrors.email = 'Email is invalid';
            isValid = false;
        }
        
        // Password validation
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
        
        // Validate form
        if (!validateForm()) {
            return;
        }
        
        setIsLoading(true);
        
        try {
            const response = await loginAdmin(email, password);
            
            if (response && response.success) {
                console.log('Login successful, updating state');
                // Store user data (token is already stored in loginAdmin function)
                if (response.user) {
                    localStorage.setItem('adminUser', JSON.stringify(response.user));
                }
                
                // Update state
                setUser(response.user);
                setIsAuthenticated(true);
                
                // Show success message
                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful',
                    text: 'Welcome to Merit Crackers Admin Panel',
                    timer: 2000,
                    confirmButtonText: 'Continue',
                    confirmButtonColor: '#3085d6',
                    showConfirmButton: true
                });
                
                // Reset form
                setEmail('');
                setPassword('');
                setErrors({});
            } else {
                throw new Error('Login response did not indicate success');
            }
        } catch (error) {
            console.error('Login handler error:', error);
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
            showConfirmButton: false
        });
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
        isAuthChecking,
        error,
        
        // Methods
        handleLogin,
        handleLogout,
        validateForm,
        headerData
    };

    return (
        <AuthContext.Provider value={authContextValue}>
            {!isAuthChecking && children}
        </AuthContext.Provider>
    );
};
