import api from './api';
import type { Review, CreateReviewRequest } from '@/types';

export const reviewService = {
  // Lấy review của phim theo IMDB ID
  getByMovieId: (imdbId: string, page?: number) =>
    api.get<{ data: Review[]; total: number }>(`/reviews/movie/${imdbId}`, {
      params: { page },
    }),

  // Lấy review của user hiện tại
  getMyReviews: () =>
    api.get<{ data: Review[]; total: number }>('/reviews/my'),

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
};
