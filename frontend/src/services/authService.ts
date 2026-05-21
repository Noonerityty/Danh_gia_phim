import { mockAuthService } from './mockAuthService';
import type { LoginRequest, RegisterRequest } from '@/types';

// Using mock service for frontend development
export const authService = {
  // Đăng nhập
  login: (data: LoginRequest) =>
    mockAuthService.login(data),

  // Đăng ký
  register: (data: RegisterRequest) =>
    mockAuthService.register(data),

  // Đăng xuất
  logout: () => {
    localStorage.removeItem('token');
    return Promise.resolve();
  },

  // Lấy thông tin user hiện tại
  getCurrentUser: () =>
    mockAuthService.getCurrentUser(),

  // Refresh token
  refreshToken: async () => {
    const response = await mockAuthService.getCurrentUser();
    return response;
  },
};
