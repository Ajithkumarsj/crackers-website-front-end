import api from '../../../core/interceptors/axiosInterceptor';

const handleApiError = (error) => {
  if (error.response && error.response.data) {
    return new Error(
      error.response.data.message ||
      error.response.data.msg ||
      'An error occurred. Please try again.'
    );
  }
  return new Error('Network error. Please check your connection and try again.');
};

const setUserToken = (token) => {
  localStorage.setItem('userToken', token);
};

const removeUserToken = () => {
  localStorage.removeItem('userToken');
};

// ✅ Login a user
export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/api/v1/auth/user/login', { email, password });
    const { success, token, user } = response.data;

    if (success && token) {
      setUserToken(token);
      return { success, token, user };
    }

    throw new Error('Login failed. Please try again.');
  } catch (error) {
    throw handleApiError(error);
  }
};

// ✅ Register a new user
export const registerUser = async (userData) => {
  try {
    const response = await api.post('/api/v1/auth/user/register', userData);
    const { success, token, user } = response.data;

    if (success && token) {
      setUserToken(token);
      return { success, token, user };
    }

    throw new Error('Registration failed. Please try again.');
  } catch (error) {
    throw handleApiError(error);
  }
};

// ✅ Check authentication status
export const checkAuthStatus = async () => {
  try {
    const token = localStorage.getItem('userToken');
    if (!token) {
      throw new Error('No token found');
    }

    const response = await api.get('/api/v1/auth/user/me');
    const { success, user } = response.data;

    if (success) {
      return { success, user };
    }

    throw new Error('Failed to verify authentication');
  } catch (error) {
    removeUserToken();
    throw handleApiError(error);
  }
};

// ✅ Send password reset link
export const sendPasswordResetLink = async (email) => {
  try {
    const response = await api.post('/api/v1/auth/user/forgot-password', { email });

    if (response.data?.success) {
      return response.data;
    }

    throw new Error('Failed to send password reset link.');
  } catch (error) {
    throw handleApiError(error);
  }
};

// ✅ Reset password with token
export const resetPassword = async (token, newPassword) => {
  try {
    const response = await api.post(`/api/v1/auth/user/reset-password/${token}`, {
      password: newPassword,
    });

    if (response.data?.success) {
      return response.data;
    }

    throw new Error('Failed to reset password.');
  } catch (error) {
    throw handleApiError(error);
  }
};

// ✅ Change user password (authenticated)
export const updatePassword = async (userId, data) => {
  try {
    const response = await api.post(`/api/v1/auth/change-password/${userId}`, data);

    if (!response.data.success) {
      throw new Error(response.data.message || response.data.msg || 'Failed to change password');
    }

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || error.message || 'Could not update password'
    );
  }
};