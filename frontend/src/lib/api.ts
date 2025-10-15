import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface User {
  id: string;
  email: string;
  fullName: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export const authAPI = {
  signUp: async (email: string, password: string, fullName: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/signup', { email, password, fullName });
    return response.data;
  },

  signIn: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post('/auth/signin', { email, password });
    return response.data;
  },

  getMe: async (): Promise<{ user: User }> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

export default api;