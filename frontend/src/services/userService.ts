import api from './api';
import type { UserProfile } from '@/types';

export const userService = {
  // Lấy profile user
  getProfile: (userId: string) =>
    api.get<UserProfile>(`/users/${userId}`),

  // Update profile
  updateProfile: (userId: string, data: Partial<UserProfile>) =>
    api.put<UserProfile>(`/users/${userId}`, data),

  // Lấy thống kê user
  getStats: (userId: string) =>
    api.get(`/users/${userId}/stats`),
};
