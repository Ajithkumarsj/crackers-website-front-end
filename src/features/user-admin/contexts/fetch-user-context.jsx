import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { fetchUser } from '../services/fetch-user';
import Swal from 'sweetalert2';

export const FetchUserContext = createContext();

export const FetchUserProvider = ({ children }) => {
    const [user, setUser] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchUserData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Fetch user data without authorization token
            const data = await fetchUser();
    
            // Existing data handling logic remains the same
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
            console.error("Fetch user error:", err.message);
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
    
    
    useEffect(() => {
        fetchUserData();
    }, [fetchUserData]);

    const filteredUsers = useMemo(() => {
        if (!user || !Array.isArray(user)) return [];
        
        return user.filter(userData => {
            if (!userData) return false;
            return (
                (userData.username && userData.username.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (userData.role && userData.role.toLowerCase().includes(searchTerm.toLowerCase()))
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
            error,
            fetchUserData,
            searchTerm,
            handleSearch
        }}>
            {children}
        </FetchUserContext.Provider>
    );
};

