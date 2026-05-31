import api from './api';
import { mockAuthService } from './mockAuthService';
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types';

export const authService = {
  // Đăng nhập sử dụng API thật
  login: async (data: LoginRequest): Promise<{ data: AuthResponse }> => {
    try {
      // Gọi API login với usernameOrEmail
      const response = await api.post('/auth/login', {
        usernameOrEmail: data.email,
        password: data.password,
      });

      const { token, id, username, email, expiresAt, role } = response.data;

      // Lưu email để dùng khi getCurrentUser
      sessionStorage.setItem('userEmail', email);

      return {
        data: {
          token,
          user: {
            id,
            username,
            email,
          },
        },
      };
    } catch (error: any) {
      // Chuyển đổi lỗi từ backend sang định dạng frontend
      if (error.response?.status === 401) {
        throw {
          response: {
            status: 401,
            data: {
              message: 'Tên đăng nhập/email hoặc mật khẩu không chính xác',
            },
          },
        };
      }
      throw error;
    }
  },

  // Đăng ký (vẫn dùng mock vì backend chưa có endpoint)
  register: (data: RegisterRequest) =>
    mockAuthService.register(data),

  // Đăng xuất
  logout: async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (token) {
        await api.post('/auth/logout', null, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      sessionStorage.removeItem('token');
    }
  },

  // Lấy thông tin user hiện tại từ API
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return {
        data: {
          id: response.data.id,
          username: response.data.username,
          email: sessionStorage.getItem('userEmail') || response.data.username,
        },
      };
    } catch (error) {
      throw error;
    }
  },

  // Refresh token
  refreshToken: async () => {
    const response = await authService.getCurrentUser();
    return response;
  },
};
