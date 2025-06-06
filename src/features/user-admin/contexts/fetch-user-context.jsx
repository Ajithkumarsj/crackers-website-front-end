import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  fetchUser,
  addNewUser,
  checkUsernameExists,
  checkEmailExists,
  updateUserProfile,
  updateAdminProfile as apiUpdateAdminProfile
} from '../services/fetch-user';
import Swal from 'sweetalert2';

export const FetchUserContext = createContext();

export const FetchUserProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user',
    contact: '',
    address: '',
    pincode: ''
  });

  const [errors, setErrors] = useState({});
  const [isUpdatingAdmin, setIsUpdatingAdmin] = useState(false);
  const [adminUpdateError, setAdminUpdateError] = useState(null);

  // Fetch users from backend
  const fetchUserData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchUser();

      if (data?.users && Array.isArray(data.users)) {
        setUser(data.users);
      } else if (Array.isArray(data)) {
        setUser(data);
      } else {
        setUser([]);
        throw new Error('Invalid data format received from server');
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch user data');
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to fetch user data.',
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Update regular user profile
  const updateProfile = async (updatedData, onSuccess) => {
    try {
      const result = await updateUserProfile(updatedData);

      if (result.success) {
        Swal.fire({
          icon: 'success',
          title: 'Profile Updated',
          text: 'Your profile has been successfully updated.',
          timer: 1500,
          showConfirmButton: false
        });

        setFormData(prev => ({
          ...prev,
          ...result.user
        }));

        await fetchUserData();

        if (onSuccess) onSuccess();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Update Failed',
          text: result.message || 'Unable to update profile.'
        });
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.message || 'An unexpected error occurred.'
      });
    }
  };

  // Update admin profile
 const updateAdminProfile = async (updatedData, onSuccess) => {
  setIsUpdatingAdmin(true);
  setAdminUpdateError(null);

  // Check if user_id exists before proceeding
  if (!updatedData.user_id) {
    setAdminUpdateError('User ID is missing in update data.');
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'User ID is missing. Cannot update profile.',
    });
    setIsUpdatingAdmin(false);
    return;
  }

  try {
    const result = await apiUpdateAdminProfile(updatedData);

    if (result.success) {
      Swal.fire({
        icon: 'success',
        title: 'Profile Updated',
        text: 'Admin profile updated successfully.',
        timer: 1500,
        showConfirmButton: false,
      });

      // Use returned user data or fallback to updatedData
      const updatedUser = result.user || updatedData;

      // Update local form state
      setFormData(prev => ({
        ...prev,
        ...updatedUser,
      }));

      // Update global user state (from context)
      setUser(updatedUser);

      // Update localStorage
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));

      // Refetch user data if you want to sync with server
      await fetchUserData();

      if (onSuccess) onSuccess();
    } else {
      setAdminUpdateError(result.message || 'Failed to update admin profile.');
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: result.message || 'Unable to update admin profile.',
      });
    }
  } catch (err) {
    setAdminUpdateError(err.message || 'Unexpected error updating profile.');
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: err.message || 'An unexpected error occurred while updating admin profile.',
    });
  } finally {
    setIsUpdatingAdmin(false);
  }
};



  // Handle form input changes with async validations for username/email uniqueness
  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'username') {
      if (!value.trim()) {
        setErrors(prev => ({ ...prev, username: 'Username is required' }));
      } else if (value.trim().length > 2) {
        try {
          const res = await checkUsernameExists(value.trim());
          setErrors(prev => ({
            ...prev,
            username: res.exists ? 'Username already taken' : ''
          }));
        } catch {
          setErrors(prev => ({ ...prev, username: 'Error checking username' }));
        }
      } else {
        setErrors(prev => ({ ...prev, username: '' }));
      }
      return;
    }

    if (name === 'email') {
      if (!value.trim()) {
        setErrors(prev => ({ ...prev, email: 'Email is required' }));
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        setErrors(prev => ({ ...prev, email: 'Email is invalid' }));
      } else {
        try {
          const res = await checkEmailExists(value.trim());
          setErrors(prev => ({
            ...prev,
            email: res.exists ? 'Email already in use' : ''
          }));
        } catch {
          setErrors(prev => ({ ...prev, email: 'Error checking email' }));
        }
      }
      return;
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form data before submit (password validation can be skipped for updates)
  const validate = (isUpdate = false) => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!isUpdate) {
      if (!formData.password.trim()) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact number is required';
    } else if (!/^\d{10}$/.test(formData.contact)) {
      newErrors.contact = 'Contact must be 10 digits';
    }

    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Pincode must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission for adding new user
  const handleSubmit = async (e, onClose) => {
    e.preventDefault();
    if (validate()) {
      setIsAddingUser(true);
      try {
        const response = await addNewUser({ ...formData });

        if (response?.success) {
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: `${formData.role === 'admin' ? 'Admin' : 'User'} added successfully!`,
            timer: 1500,
            showConfirmButton: false,
          });
          setFormData({
            username: '',
            email: '',
            password: '',
            role: 'user',
            contact: '',
            address: '',
            pincode: ''
          });
          await fetchUserData();
          if (onClose) onClose();
        } else {
          const msg = response.message?.toLowerCase();
          if (msg?.includes('username')) {
            setErrors(prev => ({ ...prev, username: response.message }));
          } else if (msg?.includes('email')) {
            setErrors(prev => ({ ...prev, email: response.message }));
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Registration Failed',
              text: response.message || 'Failed to add user. Please try again.',
            });
          }
        }
      } catch (err) {
        Swal.fire({
          icon: 'error',
          title: 'Registration Failed',
          text: err.message || 'Failed to add user. Please try again.',
        });
      } finally {
        setIsAddingUser(false);
      }
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  // Filter users based on searchTerm
  const filteredUsers = useMemo(() => {
    if (!Array.isArray(user)) return [];
    return user.filter(u => {
      return (
        (u.username && u.username.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (u.role && u.role.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (u.email && u.email.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    });
  }, [user, searchTerm]);

  const handleSearch = (term) => setSearchTerm(term);

  return (
    <FetchUserContext.Provider value={{
      user,
      setUser,
      filteredUsers,
      isLoading,
      isAddingUser,
      error,
      fetchUserData,
      searchTerm,
      handleSearch,
      formData,
      errors,
      handleChange,
      handleSubmit,
      updateProfile,
      updateAdminProfile,
      isUpdatingAdmin,
      adminUpdateError,
    }}>
      {children}
    </FetchUserContext.Provider>
  );
};
