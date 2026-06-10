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

      // Lưu thông tin user vào sessionStorage
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('userId', id);
      sessionStorage.setItem('userName', username);
      sessionStorage.setItem('userEmail', email);
      if (role) {
        sessionStorage.setItem('userRole', role);
      }

      return {
        data: {
          token,
          user: {
            id,
            username,
            email,
            role: role || 'USER',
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
      if (error.response?.status === 403) {
        // Tài khoản bị vô hiệu hóa
        throw {
          response: {
            status: 403,
            data: {
              message: error.response.data?.message || 'Tài khoản của bạn đã bị vô hiệu hóa. Vui lòng liên hệ quản trị viên.',
            },
          },
        };
      }
      throw error;
    }
  },

  // Đăng ký sử dụng API thật
  register: async (data: RegisterRequest): Promise<{ data: AuthResponse }> => {
    try {
      const response = await api.post('/auth/signup', {
        username: data.username,
        email: data.email,
        password: data.password,
      });

      const { token, id, username, email, expiresAt, role } = response.data;

      // Lưu thông tin user vào sessionStorage
      sessionStorage.setItem('token', token);
      sessionStorage.setItem('userId', id);
      sessionStorage.setItem('userName', username);
      sessionStorage.setItem('userEmail', email);
      if (role) {
        sessionStorage.setItem('userRole', role);
      }

      return {
        data: {
          token,
          user: {
            id,
            username,
            email,
            role: role || 'USER',
          },
        },
      };
    } catch (error: any) {
      // Xử lý lỗi từ backend
      if (error.response?.status === 409) {
        // Conflict - email hoặc username đã tồn tại
        const message = error.response.data?.message || 'Email hoặc tên đăng nhập đã được sử dụng';
        throw {
          response: {
            status: 409,
            data: { message },
          },
        };
      }
      if (error.response?.status === 400) {
        // Validation error
        throw {
          response: {
            status: 400,
            data: {
              message: error.response.data?.message || 'Dữ liệu không hợp lệ',
            },
          },
        };
      }
      throw error;
    }
  },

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

  // Lấy thông tin user hiện tại từ sessionStorage
  getCurrentUser: async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        throw new Error('No token found');
      }

      // Lấy thông tin từ sessionStorage thay vì gọi API
      // vì thông tin đã được lưu khi login
      const id = sessionStorage.getItem('userId');
      const username = sessionStorage.getItem('userName');
      const email = sessionStorage.getItem('userEmail');
      const role = sessionStorage.getItem('userRole') || 'USER';

      if (!id || !username) {
        throw new Error('User info not found in storage');
      }

      return {
        data: {
          id,
          username,
          email: email || username,
          role: role as 'USER' | 'ADMIN',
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
