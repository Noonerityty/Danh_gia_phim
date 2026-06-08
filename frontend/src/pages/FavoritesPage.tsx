import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { Header } from '@/components/common';
import { FavoriteItemCard, FavoriteEmpty } from '@/components/favorite';
import { useFavorite } from '@/hooks/useFavorite';
import { MOVIES_PER_PAGE } from '@/lib/constants';

export const FavoritesPage = () => {
  const { favorites, isLoading, error, removeFromFavorites, refetch } = useFavorite();
  const [currentPage, setCurrentPage] = useState(1);
  const [removingId, setRemovingId] = useState<string | null>(null);

  useEffect(() => {
    setCurrentPage(1);
  }, [favorites.length]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
          <p className="text-white mt-4">Đang tải yêu thích...</p>
        </div>
      </div>
    );
  }

  // Calculate pagination
  const totalPages = Math.ceil(favorites.length / MOVIES_PER_PAGE) || 1;
  const startIdx = (currentPage - 1) * MOVIES_PER_PAGE;
  const endIdx = startIdx + MOVIES_PER_PAGE;
  const currentItems = favorites.slice(startIdx, endIdx);

  const handleRemove = async (movieId: string) => {
    setRemovingId(movieId);
    try {
      await removeFromFavorites(movieId);
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <Header />

      {/* Custom Header Section */}
      <div className="bg-gradient-to-b from-gray-900 to-black py-8 border-b border-gray-800 pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link
            to="/search"
            className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 mb-6 transition-colors w-fit"
          >
            <ChevronLeft className="w-5 h-5" />
            Quay lại
          </Link>

          <h1 className="text-4xl font-bold text-white mb-2">❤️ Danh sách yêu thích</h1>
          <p className="text-gray-400">
            {favorites.length === 0
              ? 'Danh sách yêu thích của bạn trống'
              : `${favorites.length} bộ phim trong danh sách yêu thích`}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="bg-red-900/20 border border-red-500 text-red-300 px-6 py-4 rounded-lg mb-6">
            ⚠️ {error}
            <button
              onClick={() => refetch()}
              className="ml-4 underline hover:text-red-200"
            >
              Thử lại
            </button>
          </div>
        )}

        {favorites.length === 0 ? (
          <FavoriteEmpty />
        ) : (
          <>
            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {currentItems.map(item => (
                <FavoriteItemCard
                  key={item.id}
                  item={item}
                  onRemove={handleRemove}
                  isRemoving={removingId === item.movieId}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Trước
                </button>

                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 rounded transition-colors ${
                        currentPage === page
                          ? 'bg-yellow-500 text-black font-semibold'
                          : 'bg-gray-800 text-white hover:bg-gray-700'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Sau
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
