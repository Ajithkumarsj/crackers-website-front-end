import api from '../../../core/interceptors/axiosInterceptor';

// Helper function to check if token is valid format
const isValidToken = (token) => {
  if (!token) return false;
  // Basic check: tokens are usually in JWT format which has 3 parts separated by dots
  const parts = token.split('.');
  return parts.length === 3;
};

export const loginAdmin = async (email, password) => {
  try {
    // Clear any existing tokens before login attempt
    localStorage.removeItem('adminToken');
    delete api.defaults.headers.common['Authorization'];

    const response = await api.post('/api/v1/auth/admin/login', { email, password });
    
    // Check if the response indicates success
    if (response.data && response.data.success) {
      if (response.data.token) {
        // Store the token in localStorage
        localStorage.setItem('adminToken', response.data.token);
        
        // Set the token in the axios default headers for future requests
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        
        console.log('Login successful, token stored and headers set');
      }
      return response.data;
    } else {
      throw new Error('Admin login failed. Please try again.');
    }
  } catch (error) {
    console.error('Login error:', error);
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Login failed. Please try again.');
    } else {
      throw new Error('Network error. Please check your connection and try again.');
    }
  }
};

export const checkAuthStatus = async () => {
  try {
    const token = localStorage.getItem('adminToken');
    
    if (!token) {
      console.log('No token found in localStorage');
      throw new Error('No token found');
    }
    
    if (!isValidToken(token)) {
      console.log('Invalid token format, removing token');
      localStorage.removeItem('adminToken');
      throw new Error('Invalid token format');
    }
    
    console.log('Checking auth status with token:', token.substring(0, 10) + '...');
    
    // Ensure the token is set in the axios default headers
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    // Log the headers being sent
    console.log('Request headers:', {
      Authorization: api.defaults.headers.common['Authorization']
    });
    
    // Make the request to check authentication status with explicit headers
    const response = await api.get('/api/v1/auth/admin/me', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    // Check if the response indicates success
    if (response.data && response.data.success) {
      console.log('Auth check successful:', response.data);
      return response.data;
    } else {
      console.log('Auth check failed with response:', response.data);
      throw new Error('Authentication failed');
    }
  } catch (error) {
    console.error('Auth check error details:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data
    });
    
    // Remove the invalid token
    localStorage.removeItem('adminToken');
    delete api.defaults.headers.common['Authorization'];
    
    if (error.response) {
      if (error.response.status === 401) {
        throw new Error('Invalid or expired token');
      } else if (error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message);
      }
    }
    
    if (error.message) {
      throw error;
    }
    
    throw new Error('Authentication failed. Please log in again.');
  }
};

// Add a function to initialize auth on app load
export const initializeAuth = () => {
  try {
    const token = localStorage.getItem('adminToken');
    
    if (token && isValidToken(token)) {
      console.log('Initializing auth with token:', token.substring(0, 10) + '...');
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      return true;
    } else if (token) {
      console.log('Found invalid token during initialization, removing');
      localStorage.removeItem('adminToken');
    }
    
    return false;
  } catch (error) {
    console.error('Error initializing auth:', error);
    localStorage.removeItem('adminToken');
    return false;
  }
};

// Add a logout function to clear auth state
export const logoutAdmin = () => {
  console.log('Logging out admin user');
  localStorage.removeItem('adminToken');
  localStorage.removeItem('lastAdminPage');
  localStorage.removeItem('adminUser');
  delete api.defaults.headers.common['Authorization'];
};
export const changeAdminPassword = async (adminId, payload) => {
  try {
    const token = localStorage.getItem('adminToken');
    if (!token || !isValidToken(token)) {
      throw new Error('Admin is not authenticated');
    }

    if (!adminId || typeof payload !== 'object') {
      throw new Error('Missing required data for password change');
    }

    const response = await api.post(`/api/v1/auth/admin/change-password/${adminId}`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    console.error('Password change error:', error);
    if (error.response && error.response.data) {
      throw new Error(error.response.data.error || error.response.data.message || 'Password change failed');
    }
    throw new Error('Unexpected error during password change');
  }
};
