import api from './api';
import type { WatchlistItem, AddToWatchlistRequest, IsInWatchlistResponse } from '@/types';

export const watchlistService = {
  // Lấy danh sách watchlist
  getWatchlist: () =>
    api.get<WatchlistItem[]>('/watchlist'),

  // Thêm vào watchlist
  addToWatchlist: (request: AddToWatchlistRequest) =>
    api.post<void>('/watchlist', request),

  // Xóa khỏi watchlist
  removeFromWatchlist: (imdbId: string) =>
    api.delete<void>(`/watchlist/${imdbId}`),

  // Kiểm tra có trong watchlist không
  isInWatchlist: (imdbId: string) =>
    api.get<IsInWatchlistResponse>(`/watchlist/${imdbId}`),
};
