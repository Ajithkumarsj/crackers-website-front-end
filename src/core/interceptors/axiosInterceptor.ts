/// <reference types="vite/client" />

import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

const api = axios.create({
	baseURL: API_URL,
})

api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const adminToken = localStorage.getItem('adminToken');
    const userToken = localStorage.getItem('userToken');
    const token = adminToken || userToken;
    
    // If token exists, add it to the headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Interceptor adding token to request:', config.url);
    }
    
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 errors (unauthorized)
    if (error.response && error.response.status === 401) {
      console.log('401 Unauthorized response detected, clearing tokens');
      // Clear tokens if they exist
      localStorage.removeItem('adminToken');
      localStorage.removeItem('userToken');
      delete api.defaults.headers.common['Authorization'];
      
    
    }
    
    return Promise.reject(error);
  }
);



export default api




// import axios from 'axios'

// const API_URL = import.meta.env.VITE_API_URL

// const api = axios.create({
// 	baseURL: API_URL,
// })

// export default api
