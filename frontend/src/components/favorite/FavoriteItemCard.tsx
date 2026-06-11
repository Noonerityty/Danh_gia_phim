import { Heart, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { FavoriteItem } from '@/types';

interface FavoriteItemCardProps {
  item: FavoriteItem;
  onRemove: (movieId: string) => Promise<void>;
  isRemoving?: boolean;
}

export const FavoriteItemCard = ({ item, onRemove, isRemoving = false }: FavoriteItemCardProps) => {
  const handleRemove = async () => {
    try {
      await onRemove(item.movieId);
    } catch (error) {
      console.error('Failed to remove from favorites:', error);
    }
  };

  const addedDate = new Date(item.addedAt).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="group relative bg-gray-900 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/50">
      {/* Poster Image */}
      <div className="relative h-64 overflow-hidden bg-gray-800">
        {item.posterUrl ? (
          <img
            src={item.posterUrl}
            alt={item.movieTitle}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
            <span className="text-gray-500">Không có ảnh</span>
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors duration-300" />

        {/* Action Buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/movie/${item.movieId}`}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-500 text-black hover:bg-yellow-400 transition-colors duration-200 shadow-lg"
            title="Xem chi tiết"
          >
            <Play className="w-6 h-6 ml-0.5" />
          </Link>

          <button
            onClick={handleRemove}
            disabled={isRemoving}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            title="Xóa khỏi yêu thích"
          >
            <Heart className="w-6 h-6 fill-current" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-white truncate group-hover:text-yellow-400 transition-colors duration-200 mb-2">
          {item.movieTitle}
        </h3>
        <p className="text-xs text-gray-400">
          Thêm vào: {addedDate}
        </p>
      </div>
    </div>
  );
};
