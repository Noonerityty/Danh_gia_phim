import api from './api';
import type { Review, CreateReviewRequest } from '@/types';

export const reviewService = {
  // Lấy review của phim
  getByMovieId: (movieId: string, page?: number) =>
    api.get<{ data: Review[]; total: number }>(`/movies/${movieId}/reviews`, {
      params: { page },
    }),

  // Lấy review của user
  getByUserId: (userId: string, page?: number) =>
    api.get<{ data: Review[]; total: number }>(`/users/${userId}/reviews`, {
      params: { page },
    }),

  // Lấy chi tiết review
  getById: (id: string) =>
    api.get<Review>(`/reviews/${id}`),

  // Tạo review
  create: (data: CreateReviewRequest) =>
    api.post<Review>('/reviews', data),

  // Update review
  update: (id: string, data: Partial<CreateReviewRequest>) =>
    api.put<Review>(`/reviews/${id}`, data),

  // Xóa review
  delete: (id: string) =>
    api.delete(`/reviews/${id}`),

  // Like review
  like: (id: string) =>
    api.post(`/reviews/${id}/like`, {}),

  // Dislike review
  dislike: (id: string) =>
    api.post(`/reviews/${id}/dislike`, {}),
};
