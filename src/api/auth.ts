import apiClient from './client';
import * as SecureStore from 'expo-secure-store';
import {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  GoogleAuthData,
  User,
} from '../types/api';

export const authAPI = {
  // Login
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      '/auth/login',
      credentials,
      false // No auth required for login
    );

    if (response.token) {
      await SecureStore.setItemAsync('authToken', response.token);
    }

    return response;
  },

  // Register
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      '/auth/register',
      credentials,
      false
    );

    if (response.token) {
      await SecureStore.setItemAsync('authToken', response.token);
    }

    return response;
  },

  // Google OAuth
  googleAuth: async (googleData: GoogleAuthData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      '/auth/google',
      googleData,
      false
    );

    if (response.token) {
      await SecureStore.setItemAsync('authToken', response.token);
    }

    return response;
  },

  // Get current user
  me: async (): Promise<{ user: User; has_completed_onboarding: boolean }> => {
    return await apiClient.get('/auth/me');
  },

  // Logout
  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } finally {
      await SecureStore.deleteItemAsync('authToken');
    }
  },

  // Refresh token
  refresh: async (): Promise<{ token: string }> => {
    const response = await apiClient.post<{ token: string }>('/auth/refresh');

    if (response.token) {
      await SecureStore.setItemAsync('authToken', response.token);
    }

    return response;
  },
};