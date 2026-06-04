import { useState, useEffect, useCallback } from 'react';
import { watchlistService } from '@/services/watchlistService';
import type { WatchlistItem } from '@/types';

interface UseWatchlistResult {
  watchlist: WatchlistItem[];
  isLoading: boolean;
  error: string | null;
  addToWatchlist: (movieId: string) => Promise<void>;
  removeFromWatchlist: (movieId: string) => Promise<void>;
  isInWatchlist: (movieId: string) => Promise<boolean>;
  refetch: () => Promise<void>;
}

export const useWatchlist = (): UseWatchlistResult => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch watchlist
  const fetchWatchlist = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await watchlistService.getWatchlist();
      setWatchlist(response.data || []);
    } catch (err) {
      console.error('Error fetching watchlist:', err);
      setError(err instanceof Error ? err.message : 'Failed to load watchlist');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load watchlist on mount
  useEffect(() => {
    fetchWatchlist();
  }, [fetchWatchlist]);

  // Add to watchlist
  const addToWatchlist = useCallback(async (imdbId: string) => {
    try {
      setError(null);
      await watchlistService.addToWatchlist({ imdbId });
      // Refresh watchlist after adding
      await fetchWatchlist();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add to watchlist';
      console.error('Error adding to watchlist:', err);
      setError(errorMessage);
      throw err;
    }
  }, [fetchWatchlist]);

  // Remove from watchlist
  const removeFromWatchlist = useCallback(async (imdbId: string) => {
    try {
      setError(null);
      await watchlistService.removeFromWatchlist(imdbId);
      // Refresh watchlist after removing
      await fetchWatchlist();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to remove from watchlist';
      console.error('Error removing from watchlist:', err);
      setError(errorMessage);
      throw err;
    }
  }, [fetchWatchlist]);

  // Check if movie is in watchlist
  const isInWatchlist = useCallback(async (imdbId: string): Promise<boolean> => {
    try {
      const response = await watchlistService.isInWatchlist(imdbId);
      return response.data.inWatchlist;
    } catch (err) {
      console.error('Error checking watchlist status:', err);
      return false;
    }
  }, []);

  return {
    watchlist,
    isLoading,
    error,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    refetch: fetchWatchlist,
  };
};
