import api from './api';
import type { AdminUser, AdminReview, UpdateRoleRequest } from '@/types/admin';

const ADMIN_API = '/admin';

export const adminService = {
  // User Management
  getAllUsers: async (): Promise<AdminUser[]> => {
    const response = await api.get(`${ADMIN_API}/users`);
    return response.data;
  },

  getUserById: async (id: string): Promise<AdminUser> => {
    const response = await api.get(`${ADMIN_API}/users/${id}`);
    return response.data;
  },

  updateUserRole: async (id: string, request: UpdateRoleRequest): Promise<AdminUser> => {
    const response = await api.patch(`${ADMIN_API}/users/${id}/role`, request);
    return response.data;
  },

  deactivateUser: async (id: string): Promise<void> => {
    await api.patch(`${ADMIN_API}/users/${id}/deactivate`);
  },

  reactivateUser: async (id: string): Promise<void> => {
    await api.patch(`${ADMIN_API}/users/${id}/reactivate`);
  },

  // Review Management
  getReviewsForMovie: async (imdbId: string): Promise<AdminReview[]> => {
    const response = await api.get(`${ADMIN_API}/reviews/movie/${imdbId}`);
    return response.data;
  },

  getReviewsByUser: async (userId: string): Promise<AdminReview[]> => {
    const response = await api.get(`${ADMIN_API}/reviews/user/${userId}`);
    return response.data;
  },

  restoreReview: async (reviewId: string): Promise<void> => {
    await api.patch(`${ADMIN_API}/reviews/${reviewId}/restore`);
  },

  deleteReview: async (reviewId: string): Promise<void> => {
    await api.patch(`${ADMIN_API}/reviews/${reviewId}/delete`);
  },
};
