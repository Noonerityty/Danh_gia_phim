import { useState, useCallback, useEffect } from 'react';
import { Bookmark, BookmarkOff } from 'lucide-react';

interface WatchlistButtonProps {
  imdbId: string;
  isInWatchlist: boolean;
  onAdd: (imdbId: string) => Promise<void>;
  onRemove: (imdbId: string) => Promise<void>;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const WatchlistButton = ({
  imdbId,
  isInWatchlist: initialIsInWatchlist,
  onAdd,
  onRemove,
  disabled = false,
  className = '',
  size = 'md',
}: WatchlistButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(initialIsInWatchlist);

  // Sync local state with prop when prop changes from parent
  useEffect(() => {
    setIsInWatchlist(initialIsInWatchlist);
  }, [initialIsInWatchlist]);

  const handleClick = useCallback(async () => {
    try {
      setIsLoading(true);
      if (isInWatchlist) {
        await onRemove(imdbId);
        setIsInWatchlist(false);
      } else {
        await onAdd(imdbId);
        setIsInWatchlist(true);
      }
    } catch (error) {
      console.error('Error updating watchlist:', error);
      // Revert state on error
      setIsInWatchlist(!isInWatchlist);
    } finally {
      setIsLoading(false);
    }
  }, [imdbId, isInWatchlist, onAdd, onRemove]);

  const sizeClasses = {
    sm: 'p-2 gap-1 text-sm',
    md: 'px-4 py-2 gap-2',
    lg: 'px-6 py-3 gap-2 text-lg',
  };

  const iconClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={`
        flex items-center justify-center rounded-lg font-semibold
        transition-all duration-200 transform hover:scale-105
        ${sizeClasses[size]}
        ${isInWatchlist
          ? 'bg-yellow-500 hover:bg-yellow-600 text-black'
          : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
        }
        ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      {isLoading ? (
        <div className={`animate-spin rounded-full border-2 border-current border-t-transparent ${iconClasses[size]}`} />
      ) : (
        <>
          {isInWatchlist ? (
            <Bookmark className={iconClasses[size]} fill="currentColor" />
          ) : (
            <BookmarkOff className={iconClasses[size]} />
          )}
          <span>{isInWatchlist ? 'Xóa' : 'Thêm vào Danh sách xem'}</span>
        </>
      )}
    </button>
  );
};
