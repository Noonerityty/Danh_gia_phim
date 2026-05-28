import api from './api';
import { getMockMovieDetails, searchMockMovies } from '@/data/mockMovies';
import type { Movie, MovieFilters, OmdbMovie, OmdbSearchResponse } from '@/types';

export const movieService = {
  // ========== Local App API ==========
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

  // ========== OMDB API Integration ==========
  // Tìm kiếm phim trên OMDB - với fallback to mock data
  searchOmdb: async (title: string, page: number = 1) => {
    try {
      const response = await api.get<OmdbSearchResponse>('/movies/omdb/search', {
        params: {
          title,
          page,
        },
      });
      return response.data;
    } catch (error) {
      console.warn('Error searching movies from API, using mock data:', error);
      
      // Fallback to mock data
      const mockResults = searchMockMovies(title);
      if (mockResults.length > 0) {
        console.log('Using mock data for search:', title);
        return {
          Search: mockResults,
          totalResults: mockResults.length.toString(),
          Response: 'True',
        };
      }
      
      // If no results found in mock data
      return {
        Search: [],
        totalResults: '0',
        Response: 'False',
        Error: 'No results found',
      };
    }
  },

  // Lấy chi tiết phim từ OMDB - với fallback to mock data
  getOmdbMovieByImdbId: async (imdbId: string) => {
    try {
      const response = await api.get<OmdbMovie>(`/movies/omdb/${imdbId}`);
      return response.data;
    } catch (error) {
      console.warn('Error fetching movie details from API, using mock data:', error);
      
      // Fallback to mock data
      const mockData = getMockMovieDetails(imdbId);
      if (mockData) {
        console.log('Using mock data for movie:', imdbId);
        return mockData;
      }
      
      // If no mock data available, throw error
      throw new Error(`Failed to fetch movie details for ${imdbId} and no mock data available`);
    }
  },

  // Lấy gợi ý phim từ OMDB
  getOmdbRecommendations: async (imdbId: string, limit: number = 5) => {
    try {
      const response = await api.get(`/movies/omdb/${imdbId}/recommendations`, {
        params: { limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      throw error;
    }
  },
};
