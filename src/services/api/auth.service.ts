import { apiClient } from './client';
import { LoginRequest, LoginResponse, Admin } from './types';

export class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    
    if (response.token) {
      localStorage.setItem('admin_token', response.token);
    }
    
    return response;
  }

  async logout(): Promise<void> {
    localStorage.removeItem('admin_token');
  }

  async getMe(): Promise<{ admin: Admin }> {
    return apiClient.get<{ admin: Admin }>('/auth/me');
  }

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    return apiClient.post<{ message: string }>('/auth/change-password', {
      currentPassword,
      newPassword
    });
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('admin_token');
    return !!token;
  }

  getToken(): string | null {
    return localStorage.getItem('admin_token');
  }
}

export const authService = new AuthService();