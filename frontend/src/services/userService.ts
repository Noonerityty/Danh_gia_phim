import api from './api';
import type { UserProfileResponse, UpdateProfileRequest } from '@/types';

export const userService = {
  // Lấy profile hiện tại
  getProfile: async (): Promise<UserProfileResponse> => {
    try {
      const response = await api.get<UserProfileResponse>('/users/me');
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw {
          response: {
            status: 401,
            data: { message: 'Vui lòng đăng nhập lại' },
          },
        };
      }
      throw error;
    }
  },

  // Cập nhật profile
  updateProfile: async (data: UpdateProfileRequest): Promise<UserProfileResponse> => {
    try {
      const response = await api.patch<UserProfileResponse>('/users/me', data);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 400) {
        throw {
          response: {
            status: 400,
            data: { message: error.response.data?.message || 'Dữ liệu không hợp lệ' },
          },
        };
      }
      if (error.response?.status === 401) {
        throw {
          response: {
            status: 401,
            data: { message: 'Vui lòng đăng nhập lại' },
          },
        };
      }
      throw error;
    }
  },
};
