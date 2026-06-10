import axios from 'axios';
import { API_BASE_URL } from '@/lib/constants';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - thêm token vào mỗi request
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Extract error message from Spring Boot error response
    if (error.response?.data?.message) {
      error.message = error.response.data.message;
    }
    
    if (error.response?.status === 401) {
      // Public endpoints that don't require auth - don't redirect
      const publicEndpoints = [
        '/api/reviews/movie/',
        '/api/movies/omdb/',
        '/api/auth/',
      ];
      
      const isPublicEndpoint = publicEndpoints.some(endpoint => 
        error.config?.url?.includes(endpoint)
      );
      
      if (!isPublicEndpoint) {
        sessionStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
