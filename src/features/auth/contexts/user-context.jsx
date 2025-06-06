import React, { createContext, useState, useEffect } from 'react';
import {
  loginUser,
  registerUser,
  checkAuthStatus,
  sendPasswordResetLink,
  updatePassword,
} from '../services/user-service';
import Swal from 'sweetalert2';

export const UserAuthContext = createContext();

export const UserAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [errors, setErrors] = useState({});

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoginView, setIsLoginView] = useState(true);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    contact: '',
    address: '',
    pincode: '',
  });

  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState('');

  // Change Password States
  const [changePasswordData, setChangePasswordData] = useState({
    old_password: '',
    new_password: '',
    confirm_password: '',
  });

  const [passwordVisibility, setPasswordVisibility] = useState({
    old_password: false,
    new_password: false,
    confirm_password: false,
  });

  const [loadingChangePassword, setLoadingChangePassword] = useState(false);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const token = localStorage.getItem('userToken');
        if (token) {
          const data = await checkAuthStatus();
          if (data?.user) {
            setUser(data.user);
            localStorage.setItem('currentUser', JSON.stringify(data.user));
          } else {
            handleLogout();
          }
        }
      } catch (error) {
        console.error('Auth verification failed:', error.message);
        handleLogout();
      } finally {
        setIsAuthChecking(false);
      }
    };

    verifyAuth();
  }, []);

  const resetForm = () => {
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

  const handleRegisterFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (formData) => {
    const errors = {};
    let isValid = true;

    if (!formData.username.trim()) {
      errors.username = 'Username is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
      isValid = false;
    }

    if (!formData.password || formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    if (!formData.contact.trim()) {
      errors.contact = 'Contact number is required';
      isValid = false;
    } else if (!/^\d{10}$/.test(formData.contact.replace(/\D/g, ''))) {
      errors.contact = 'Contact number must be 10 digits';
      isValid = false;
    }

    if (!formData.address.trim()) {
      errors.address = 'Address is required';
      isValid = false;
    }

    if (!formData.pincode.trim()) {
      errors.pincode = 'Pincode is required';
      isValid = false;
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      errors.pincode = 'Pincode must be 6 digits';
      isValid = false;
    }

    return { errors, isValid };
  };

  const handleRegisterFormSubmit = async (e) => {
    e.preventDefault();

    const { errors, isValid } = validateForm(formData);
    if (!isValid) {
      setErrors(errors);
      return;
    }

    setIsLoading(true);
    try {
      const data = await registerUser(formData);
      if (data?.success) {
        resetForm();
        await Swal.fire({
          icon: 'success',
          title: 'Registration Successful',
          text: 'You have been registered successfully!',
        });
        setIsLoginView(true);
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: err.message || 'An error occurred during registration',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const validateLoginForm = () => {
    const errors = {};
    let isValid = true;

    if (!email.trim()) {
      errors.email = 'Email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Email is invalid';
      isValid = false;
    }

    if (!password || password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(errors);
    return isValid;
  };

  const handleUserLoginFormSubmit = async (e) => {
    e.preventDefault();

    if (!validateLoginForm()) return;

    setIsLoading(true);
    try {
      const data = await loginUser(email, password);
      if (data?.success) {
        localStorage.setItem('userToken', data.token);
        setUser(data.user);
        localStorage.setItem('currentUser', JSON.stringify(data.user));

        await Swal.fire({
          icon: 'success',
          title: 'Login Successful',
          text: 'You have been logged in successfully!',
        });

        setEmail('');
        setPassword('');
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: err.message || 'Invalid email or password',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('currentUser');
    setUser(null);

    Swal.fire({
      icon: 'success',
      title: 'Logged Out',
      text: 'You have been successfully logged out',
      timer: 2000,
      showConfirmButton: false,
    });
  };

  const togglePasswordVisibility = (field) => {
    setPasswordVisibility((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);
  const toggleView = () => {
    setIsLoginView((prev) => !prev);
    setErrors({});
  };

  const handleForgotPasswordSubmit = async () => {
    if (!forgotPasswordEmail || !/\S+@\S+\.\S+/.test(forgotPasswordEmail)) {
      setForgotPasswordMessage('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    try {
      await sendPasswordResetLink(forgotPasswordEmail);
      setForgotPasswordMessage('Reset link sent to your email.');

      await Swal.fire({
        icon: 'success',
        title: 'Reset Link Sent',
        text: 'Please check your email.',
      });
    } catch (err) {
      setForgotPasswordMessage(err.message || 'Something went wrong.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePasswordInput = (e) => {
    const { name, value } = e.target;
    setChangePasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
const handleChangePasswordSubmit = async () => {
  const userId = user?.id;

  if (!userId) {
    return { success: false, message: 'Missing user ID. Please login again.' };
  }

  const { old_password, new_password, confirm_password } = changePasswordData;

  if (!old_password || !new_password || !confirm_password) {
    return { success: false, message: 'All fields are required.' };
  }

  if (new_password !== confirm_password) {
    return { success: false, message: 'New passwords do not match.' };
  }

  try {
    setLoadingChangePassword(true);
    const res = await updatePassword(userId, changePasswordData); 

    setChangePasswordData({
      old_password: '',
      new_password: '',
      confirm_password: '',
    });

    return { success: true, message: res.message || 'Password updated successfully' };
  } catch (err) {
    return {
      success: false,
      message: err.message || 'Something went wrong.',
    };
  } finally {
    setLoadingChangePassword(false);
  }
};





  const isAuthenticated = !!user;

  return (
    <UserAuthContext.Provider
      value={{
        user,
        setUser,
        isAuthenticated,
        isLoading,
        isAuthChecking,
        email,
        setEmail,
        password,
        setPassword,
        showPassword,
        toggleShowPassword,
        isLoginView,
        setIsLoginView,
        toggleView,
        handleUserLoginFormSubmit,
        formData,
        handleRegisterFormChange,
        handleRegisterFormSubmit,
        handleLogout,
        isForgotPassword,
        setIsForgotPassword,
        forgotPasswordEmail,
        setForgotPasswordEmail,
        forgotPasswordMessage,
        handleForgotPasswordSubmit,
        changePasswordData,
        handleChangePasswordInput,
        handleChangePasswordSubmit,
        passwordVisibility,
        togglePasswordVisibility,
        loadingChangePassword,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
};
