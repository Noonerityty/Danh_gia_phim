import { useState } from 'react';
import { Trash2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { WatchlistItem } from '@/types';

interface WatchlistItemProps {
  item: WatchlistItem;
  onRemove: (movieId: string) => Promise<void>;
  isLoading?: boolean;
}

export const WatchlistItemCard = ({
  item,
  onRemove,
  isLoading = false,
}: WatchlistItemProps) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = async () => {
    if (window.confirm('Bạn có chắc muốn xóa khỏi watchlist?')) {
      try {
        setIsRemoving(true);
        await onRemove(item.imdbId);
      } finally {
        setIsRemoving(false);
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffHours < 1) return 'Vừa mới thêm';
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    
    return date.toLocaleDateString('vi-VN');
  };

  return (
    <div className="group flex flex-col bg-gradient-to-br from-slate-800 to-blue-900 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-blue-800/50">
      {/* Image Container */}
      <Link
        to={`/movie/${item.imdbId}`}
        className="relative w-full h-64 bg-blue-950 overflow-hidden"
      >
        {item.posterUrl && item.posterUrl !== 'N/A' ? (
          <img
            src={item.posterUrl}
            alt={item.movieTitle}
            className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 to-slate-900">
            <div className="text-center">
              <span className="text-gray-400 text-sm">📽️</span>
              <p className="text-gray-500 text-xs mt-2">Không có poster</p>
            </div>
          </div>
        )}

        {/* Remove Button Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.preventDefault();
              handleRemove();
            }}
            disabled={isRemoving || isLoading}
            className="bg-red-500 hover:bg-red-600 disabled:bg-red-700 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            {isRemoving ? 'Đang xóa...' : 'Xóa'}
          </button>
        </div>
      </Link>

      {/* Info Container */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        {/* Title */}
        <Link
          to={`/movie/${item.imdbId}`}
          className="text-white font-semibold line-clamp-2 group-hover:text-yellow-400 transition-colors hover:underline"
        >
          {item.movieTitle}
        </Link>

        {/* Date Added */}
        <div className="mt-3 flex items-center gap-2 text-gray-400 text-xs">
          <Clock className="w-3 h-3" />
          <span>Thêm {formatDate(item.addedAt)}</span>
        </div>
      </div>
    </div>
  );
};
