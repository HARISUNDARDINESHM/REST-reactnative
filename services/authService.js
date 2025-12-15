import axios from 'axios';

// Update this with your actual IP
const BASE_URL = 'http://192.168.68.129:3000'; // Your backend URL

const API = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for better error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout - Please check your connection');
    }
    if (!error.response) {
      throw new Error('Network error - Cannot connect to server');
    }
    throw error;
  }
);

export const authService = {
  login: async (mobileNumber, password) => {
    try {
      const response = await API.post('/auth/police/login', {
        mobileNumber,
        password,
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        // Server responded with error status
        throw new Error(error.response.data.message || 'Login failed');
      } else if (error.request) {
        // Network error
        throw new Error('Cannot connect to server. Please check your internet connection.');
      } else {
        // Other errors
        throw new Error('An unexpected error occurred');
      }
    }
  },

  getProfile: async (officerId) => {
    try {
      const response = await API.get(`/auth/police/profile?officerId=${officerId}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Failed to fetch profile');
      } else if (error.request) {
        throw new Error('Network error - Cannot fetch profile');
      } else {
        throw new Error('An unexpected error occurred');
      }
    }
  },
};