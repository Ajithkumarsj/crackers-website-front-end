import api from '../../../core/interceptors/axiosInterceptor';

export const fetchUser = async () => {
    try {
        const response = await api.get('/api/v1/auth/user/fetch');
        // Check if the response indicates success
        if (response.data && response.data.success) {
            return response.data;
        } else {
            throw new Error('Failed to fetch user data. Please try again.');
        }
    } catch (error) {
        if (error.response && error.response.data) {
            throw new Error(error.response.data.message || 'Failed to fetch user data. Please try again.');
        } else {
            throw new Error('Network error. Please check your connection and try again.');
        }
    }
};

// services/fetch-user.js

export const addNewUser = async (userData) => {
    try {
        const response = await api.post('/api/v1/auth/user/register', userData);

        if (response.data && response.data.success) {
            return response.data;
        } else {
            // Pass error details back for field-level handling
            return {
                success: false,
                field: response.data.field,
                message: response.data.message || 'Failed to add user. Please try again.'
            };
        }
    } catch (error) {
        // Field-specific error handling
        if (error.response && error.response.data) {
            const serverMessage = error.response.data.message || '';
            if (serverMessage.toLowerCase().includes('username') && serverMessage.toLowerCase().includes('taken')) {
                return { success: false, field: 'username', message: 'Username already taken. Please choose a different username.' };
            }
            if (serverMessage.toLowerCase().includes('email') &&
                (serverMessage.toLowerCase().includes('taken') ||
                 serverMessage.toLowerCase().includes('exists') ||
                 serverMessage.toLowerCase().includes('in use'))) {
                return { success: false, field: 'email', message: 'Email already in use. Please use a different email address.' };
            }
            // Other server-side errors
            return { success: false, message: serverMessage };
        }
        // Network error
        return { success: false, message: 'Network error. Please check your connection and try again.' };
    }
};

// Check if username exists
export const checkUsernameExists = async (username) => {
    try {
        const response = await api.get(`/api/v1/auth/user/check-username?username=${encodeURIComponent(username)}`);
        if (response.data && typeof response.data.exists === 'boolean') {
            return { exists: response.data.exists };
        }
        return { exists: false };
    } catch {
        return { exists: false };
    }
};

// Check if email exists
export const checkEmailExists = async (email) => {
    try {
        const response = await api.get(`/api/v1/auth/user/check-email?email=${encodeURIComponent(email)}`);
        if (response.data && typeof response.data.exists === 'boolean') {
            return { exists: response.data.exists };
        }
        return { exists: false };
    } catch {
        return { exists: false };
    }
};