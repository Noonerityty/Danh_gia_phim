import api from './api';
import type { Movie, MovieFilters } from '@/types';

export const movieService = {
  // Lấy tất cả phim với filter
  getAll: (filters?: MovieFilters) =>
    api.get<{ data: Movie[]; total: number }>('/movies', { params: filters }),

  // Lấy chi tiết phim
  getById: (id: string) =>
    api.get<Movie>(`/movies/${id}`),

  // Tìm kiếm phim
  search: (query: string, filters?: MovieFilters) =>
    api.get<Movie[]>('/movies/search', { params: { q: query, ...filters } }),

  // Lấy phim trending
  getTrending: () =>
    api.get<Movie[]>('/movies/trending'),

  // Thêm vào watchlist
  addToWatchlist: (movieId: string) =>
    api.post(`/movies/${movieId}/watchlist`, {}),

  // Xóa khỏi watchlist
  removeFromWatchlist: (movieId: string) =>
    api.delete(`/movies/${movieId}/watchlist`),

  // Lấy watchlist của user
  getWatchlist: () =>
    api.get<Movie[]>('/users/watchlist'),
};
