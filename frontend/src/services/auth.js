import api from './api';

export const authService = {
  // Login user - FIXED FOR EMAIL LOGIN
  login: async (credentials) => {
    const data = {
      email: credentials.email,   // ⬅️ Django expects 'email'
      password: credentials.password
    };
    
    console.log('Sending login data:', data);

    const response = await api.post('/token/', data);

    if (response.data) {
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
    }
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('/auth/register/', userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },
};
