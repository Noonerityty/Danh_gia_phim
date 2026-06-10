import api from './api';
import type { FavoriteItem, AddToFavoriteRequest, IsFavoriteResponse } from '@/types';

export const favoriteService = {
  // Lấy danh sách favorites
  getFavorites: () =>
    api.get<FavoriteItem[]>('/favorites'),

  // Thêm vào favorites
  addToFavorites: (request: AddToFavoriteRequest) =>
    api.post<void>('/favorites', request),

  // Xóa khỏi favorites
  removeFromFavorites: (movieId: string) =>
    api.delete<void>(`/favorites/${movieId}`),

  // Kiểm tra có trong favorites không
  isFavorite: (movieId: string) =>
    api.get<IsFavoriteResponse>(`/favorites/${movieId}`),
};
