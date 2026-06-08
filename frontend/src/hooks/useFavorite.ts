import { useState, useEffect, useCallback } from 'react';
import { favoriteService } from '@/services/favoriteService';
import type { FavoriteItem } from '@/types';

interface UseFavoriteResult {
  favorites: FavoriteItem[];
  isLoading: boolean;
  error: string | null;
  addToFavorites: (movieId: string) => Promise<void>;
  removeFromFavorites: (movieId: string) => Promise<void>;
  isFavorite: (movieId: string) => Promise<boolean>;
  refetch: () => Promise<void>;
}

export const useFavorite = (): UseFavoriteResult => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch favorites
  const fetchFavorites = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await favoriteService.getFavorites();
      setFavorites(response.data || []);
    } catch (err) {
      console.error('Error fetching favorites:', err);
      setError(err instanceof Error ? err.message : 'Failed to load favorites');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load favorites on mount
  useEffect(() => {
    fetchFavorites();
  }, [fetchFavorites]);

  // Add to favorites
  const addToFavorites = useCallback(async (movieId: string) => {
    try {
      setError(null);
      await favoriteService.addToFavorites({ movieId });
      // Refresh favorites after adding
      await fetchFavorites();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add to favorites';
      console.error('Error adding to favorites:', err);
      setError(errorMessage);
      throw err;
    }
  }, [fetchFavorites]);

  // Remove from favorites
  const removeFromFavorites = useCallback(async (movieId: string) => {
    try {
      setError(null);
      await favoriteService.removeFromFavorites(movieId);
      // Remove from local state immediately for better UX
      setFavorites(prev => prev.filter(item => item.movieId !== movieId));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to remove from favorites';
      console.error('Error removing from favorites:', err);
      setError(errorMessage);
      // Refresh on error
      await fetchFavorites();
      throw err;
    }
  }, [fetchFavorites]);

  // Check if movie is favorite
  const isFavorite = useCallback(async (movieId: string) => {
    try {
      const response = await favoriteService.isFavorite(movieId);
      return response.data.favorite;
    } catch (err) {
      console.error('Error checking favorite status:', err);
      return false;
    }
  }, []);

  return {
    favorites,
    isLoading,
    error,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    refetch: fetchFavorites,
  };
};
