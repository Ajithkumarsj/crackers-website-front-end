import api from '../../../core/interceptors/axiosInterceptor';


 // Login user with email and password

export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/api/v1/auth/user/login', { email, password });
    
    // Check if the response indicates success
    if (response.data && response.data.success) {
      
      if (response.data.token) {
        localStorage.setItem('userToken', response.data.token);
      }
      return response.data;
    } else {
      throw new Error('Login failed. Please try again.');
    }
  } catch (error) {
  
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Login failed. Please try again.');
    } else {
      throw new Error('Network error. Please check your connection and try again.');
    }
  }
};


 // Register a new user

export const registerUser = async (userData) => {
  try {
    const response = await api.post('/api/v1/auth/user/register', userData);
    
    // Check if the response indicates success
    if (response.data && response.data.success) {
      // Store token in localStorage if needed
      if (response.data.token) {
        localStorage.setItem('userToken', response.data.token);
      }
      return response.data;
    }
  } catch (error) {
    // Handle error response from server
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Registration failed. Please try again.');
    } else {
      throw new Error('Network error. Please check your connection and try again.');
    }
  }
};


//  Check authentication status for current user

export const checkAuthStatus = async () => {
  try {
    const token = localStorage.getItem('userToken');
    if (!token) {
      throw new Error('No token found');
    }
    
    const response = await api.get('/api/v1/auth/user/me');
    
    // Check if the response indicates success
    if (response.data && response.data.success) {
      return response.data;
    }else {
      throw new Error('Failed to verify authentication');
    }
  } catch (error) {
    
    localStorage.removeItem('userToken');
    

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



