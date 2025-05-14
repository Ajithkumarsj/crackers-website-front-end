import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { fetchUser, addNewUser, checkUsernameExists, checkEmailExists } from '../services/fetch-user';
import Swal from 'sweetalert2';

export const FetchUserContext = createContext();

export const FetchUserProvider = ({ children }) => {
    const [user, setUser] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isAddingUser, setIsAddingUser] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    
    // Form state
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

    const fetchUserData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchUser();
            if (data && Array.isArray(data)) {
                setUser(data);
            } else if (data && Array.isArray(data.users)) {
                setUser(data.users);
            } else if (data && data.users) {
                setUser([data.users]);
            } else {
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

const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
        ...prev,
        [name]: value
    }));

    // Username check
    if (name === 'username') {
        if (!value.trim()) {
            setErrors(prev => ({ ...prev, username: 'Username is required' }));
        } else if (value.trim().length > 2) {
            try {
                const res = await checkUsernameExists(value.trim());
                if (res.exists) {
                    setErrors(prev => ({
                        ...prev,
                        username: 'Username already taken'
                    }));
                } else {
                    setErrors(prev => ({
                        ...prev,
                        username: ''
                    }));
                }
            } catch {
                setErrors(prev => ({
                    ...prev,
                    username: 'Error checking username'
                }));
            }
        } else {
            setErrors(prev => ({
                ...prev,
                username: ''
            }));
        }
        return;
    }

    // Email check
    if (name === 'email') {
        if (!value.trim()) {
            setErrors(prev => ({ ...prev, email: 'Email is required' }));
        } else if (!/\S+@\S+\.\S+/.test(value)) {
            setErrors(prev => ({ ...prev, email: 'Email is invalid' }));
        } else {
            try {
                const res = await checkEmailExists(value.trim());
                if (res.exists) {
                    setErrors(prev => ({
                        ...prev,
                        email: 'Email already in use'
                    }));
                } else {
                    setErrors(prev => ({
                        ...prev,
                        email: ''
                    }));
                }
            } catch {
                setErrors(prev => ({
                    ...prev,
                    email: 'Error checking email'
                }));
            }
        }
        return;
    }

    // For other fields, clear error on change
    if (errors[name]) {
        setErrors(prev => ({
            ...prev,
            [name]: ''
        }));
    }
};

    const validate = () => {
        const newErrors = {};
        if (!formData.username.trim()) newErrors.username = 'Username is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.password.trim()) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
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

  const handleSubmit = async (e, onClose) => {
    e.preventDefault();
    if (validate()) {
        setIsAddingUser(true);
        try {
            const response = await addNewUser({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                role: formData.role,
                contact: formData.contact,
                address: formData.address,
                pincode: formData.pincode,
            });

            if (response && response.success) {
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
            } else if (response && (response.field === 'username' || (response.message && response.message.toLowerCase().includes('username')))) {
                setErrors(prev => ({
                    ...prev,
                    username: response.message || 'Username already taken'
                }));
            } else if (response && (response.field === 'email' || (response.message && response.message.toLowerCase().includes('email')))) {
                setErrors(prev => ({
                    ...prev,
                    email: response.message || 'Email already in use'
                }));
            } else {
                // General error
                Swal.fire({
                    icon: "error",
                    title: "Registration Failed",
                    text: response.message || "Failed to add user. Please try again.",
                });
            }
        } catch (err) {
            Swal.fire({
                icon: "error",
                title: "Registration Failed",
                text: err.message || "Failed to add user. Please try again.",
            });
        } finally {
            setIsAddingUser(false);
        }
    }
};

    useEffect(() => {
        fetchUserData();
    }, [fetchUserData]);

    const filteredUsers = useMemo(() => {
        if (!user || !Array.isArray(user)) return [];
        return user.filter(userData => {
            if (!userData) return false;
            return (
                (userData.username && userData.username.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (userData.role && userData.role.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (userData.email && userData.email.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        });
    }, [user, searchTerm]);

    const handleSearch = (term) => {
        setSearchTerm(term);
    };

    return (
        <FetchUserContext.Provider value={{
            user,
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
            handleSubmit
        }}>
            {children}
        </FetchUserContext.Provider>
    );
};
