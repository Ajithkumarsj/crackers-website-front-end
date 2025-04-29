import React, { createContext, useState, useEffect } from 'react';
import { loginUser, registerUser, checkAuthStatus } from '../services/user-service';
import Swal from 'sweetalert2';

export const UserAuthContext = createContext();

export const UserAuthProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [errors, setErrors] = useState({});

  // Form state for login
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // State to control view (login/register)
  const [isLoginView, setIsLoginView] = useState(true);

  // Form state for registration
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    contact: '',
    address: '',
    pincode: '',
  });

  // Check if user is already logged in on component mount
  useEffect(() => {
    const verifyAuth = async () => {
      setIsAuthChecking(true);
      try {
        const token = localStorage.getItem('userToken');
        if (token) {
          const data = await checkAuthStatus();
          if (data && data.user) {
            setUser(data.user);
          } else {
            handleLogout(); // Clear invalid token
          }
        }
      } catch (error) {
        console.error('Auth verification failed:', error.message);
        handleLogout(); // Clear invalid token
      } finally {
        setIsAuthChecking(false);
      }
    };
    verifyAuth();
  }, []);

  // Validate login form
  const validateLoginForm = () => {
    let formErrors = {};
    let isValid = true;

    if (!email.trim()) {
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

  // Validate registration form
  const validateRegisterForm = () => {
    let formErrors = {};
    let isValid = true;

    if (!formData.username.trim()) {
      formErrors.username = 'Username is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      formErrors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      formErrors.email = 'Email is invalid';
      isValid = false;
    }

    if (!formData.password) {
      formErrors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      formErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    if (!formData.contact.trim()) {
      formErrors.contact = 'Contact number is required';
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.contact.replace(/\D/g, ''))) {
      formErrors.contact = 'Contact number must be 10 digits';
      isValid = false;
    }

    if (!formData.address.trim()) {
      formErrors.address = 'Address is required';
      isValid = false;
    }

    if (!formData.pincode.trim()) {
      formErrors.pincode = 'Pincode is required';
      isValid = false;
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      formErrors.pincode = 'Pincode must be 6 digits';
      isValid = false;
    }

    setErrors(formErrors);
    return isValid;
  };

  // Handle registration form changes
  const handleRegisterFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Reset registration form
  const resetRegisterForm = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      contact: '',
      address: '',
      pincode: '',
    });
    setErrors({});
  };

  // Handle registration form submission
  const handleRegisterFormSubmit = async (e) => {
    e.preventDefault();

    if (!validateRegisterForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const data = await registerUser(formData);

      if (data && data.success) {
        resetRegisterForm();

        await Swal.fire({
          icon: 'success',
          title: 'Registration Successful',
          text: 'You have been registered successfully!',
          confirmButtonColor: '#3085d6',
        });

        setIsLoginView(true); // Switch to login view
      }
    } catch (err) {
      console.error('Registration error:', err);
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: err.message || 'An error occurred during registration',
        confirmButtonColor: '#d33',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle login form submission
  const handleUserLoginFormSubmit = async (event) => {
    event.preventDefault();

    if (!validateLoginForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const data = await loginUser(email, password);

      if (data && data.success) {
        if (data.token) {
          localStorage.setItem('userToken', data.token);
        }
        setUser(data.user);

        await Swal.fire({
          icon: 'success',
          title: 'Login Successful',
          text: 'You have been logged in successfully!',
          confirmButtonText: 'Continue',
          confirmButtonColor: '#3085d6',
          showConfirmButton: true,
        });

        // Reset form after successful login
        setEmail('');
        setPassword('');
      }
    } catch (err) {
      console.error('Login error:', err);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: err.message || 'Invalid email or password',
        confirmButtonColor: '#d33',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle password visibility
  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  // Toggle between login and register views
  const toggleView = () => {
    setIsLoginView((prev) => !prev);
    setErrors({}); // Clear errors when switching views
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('userToken');
     localStorage.removeItem('lastVisitedPage');
    setUser(null);

    Swal.fire({
      icon: 'success',
      title: 'Logged Out',
      text: 'You have been successfully logged out',
      timer: 2000,
      showConfirmButton: false,
    });
  };

  // Check if user is authenticated
  const isAuthenticated = !!user;

  return (
    <UserAuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthChecking,
        errors,
        email,
        setEmail,
        password,
        setPassword,
        showPassword,
        toggleShowPassword,
        handleUserLoginFormSubmit,
        formData,
        handleRegisterFormChange,
        handleRegisterFormSubmit,
        resetRegisterForm,
        handleLogout,
        isAuthenticated,
        isLoginView,
        setIsLoginView,
        toggleView,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
};