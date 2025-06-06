import api from '../../../core/interceptors/axiosInterceptor';

export const fetchUser = async () => {
    try {
        const response = await api.get('/api/v1/auth/user/fetch');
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

export const addNewUser = async (userData) => {
    try {
        const response = await api.post('/api/v1/auth/user/register', userData);

        if (response.data && response.data.success) {
            return response.data;
        } else {
            return {
                success: false,
                field: response.data.field,
                message: response.data.message || 'Failed to add user. Please try again.'
            };
        }
    } catch (error) {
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
            return { success: false, message: serverMessage };
        }
        return { success: false, message: 'Network error. Please check your connection and try again.' };
    }
};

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

//

//
export const updateUserProfile = async (userData) => {
    try {
        const response = await api.put('/api/v1/auth/user/update', userData);
        if (response.data && response.data.message === 'Profile updated successfully') {
            return { success: true, user: response.data.user };
        } else {
            return { success: false, message: response.data.message || 'Failed to update profile.' };
        }
    } catch (error) {
        if (error.response && error.response.data) {
            return { success: false, message: error.response.data.message };
        }
        return { success: false, message: 'Network error. Please try again.' };
    }
};

export const updateAdminProfile = async (adminData) => {
  try {
    const response = await api.put('/api/v1/auth/admin/update', adminData);
    console.log('Update profile response:', response.data);
    if (response.data && response.data.message === 'Admin profile updated successfully') {
      return { success: true, user: response.data.user };
    } else {
      return { success: false, message: response.data.message || 'Failed to update admin profile.' };
    }
  } catch (error) {
    if (error.response && error.response.data) {
      return { success: false, message: error.response.data.message };
    }
    return { success: false, message: 'Network error. Please try again.' };
  }
};
