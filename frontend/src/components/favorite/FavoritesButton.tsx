import { useState, useCallback, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface FavoritesButtonProps {
  movieId: string;
  isFavorite: boolean;
  onAdd: (movieId: string) => Promise<void>;
  onRemove: (movieId: string) => Promise<void>;
  disabled?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const FavoritesButton = ({
  movieId,
  isFavorite: initialIsFavorite,
  onAdd,
  onRemove,
  disabled = false,
  className = '',
  size = 'md',
}: FavoritesButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);

  // Sync local state with prop when prop changes from parent
  useEffect(() => {
    setIsFavorite(initialIsFavorite);
  }, [initialIsFavorite]);

  const handleClick = useCallback(async () => {
    try {
      setIsLoading(true);
      if (isFavorite) {
        await onRemove(movieId);
        setIsFavorite(false);
      } else {
        await onAdd(movieId);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error updating favorites:', error);
      // Revert state on error
      setIsFavorite(!isFavorite);
    } finally {
      setIsLoading(false);
    }
  }, [movieId, isFavorite, onAdd, onRemove]);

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
        ${isFavorite
          ? 'bg-red-600 hover:bg-red-700 text-white'
          : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
        }
        ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      title={isFavorite ? 'Xóa khỏi yêu thích' : 'Thêm vào yêu thích'}
    >
      {isLoading ? (
        <div className={`animate-spin rounded-full border-2 border-current border-t-transparent ${iconClasses[size]}`} />
      ) : (
        <>
          <Heart
            className={iconClasses[size]}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
          <span>{isFavorite ? 'Đã yêu thích' : 'Thêm vào yêu thích'}</span>
        </>
      )}
    </button>
  );
};
