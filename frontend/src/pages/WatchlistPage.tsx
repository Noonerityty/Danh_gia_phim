import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { Header } from '@/components/common';
import { WatchlistItemCard, WatchlistEmpty } from '@/components/watchlist';
import { useWatchlist } from '@/hooks/useWatchlist';
import { MOVIES_PER_PAGE } from '@/lib/constants';

export const WatchlistPage = () => {
  const { watchlist, isLoading, error, removeFromWatchlist, refetch } = useWatchlist();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [watchlist.length]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
          <p className="text-white mt-4">Đang tải watchlist...</p>
        </div>
      </div>
    );
  }

  // Calculate pagination
  const totalPages = Math.ceil(watchlist.length / MOVIES_PER_PAGE) || 1;
  const startIdx = (currentPage - 1) * MOVIES_PER_PAGE;
  const endIdx = startIdx + MOVIES_PER_PAGE;
  const currentItems = watchlist.slice(startIdx, endIdx);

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

          <h1 className="text-4xl font-bold text-white mb-2">Danh sách xem</h1>
          <p className="text-gray-400">
            {watchlist.length === 0 
              ? 'Watchlist của bạn trống' 
              : `${watchlist.length} bộ phim trong watchlist`}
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

        {watchlist.length === 0 ? (
          <WatchlistEmpty />
        ) : (
          <>
            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {currentItems.map((item) => (
                <WatchlistItemCard
                  key={item.id}
                  item={item}
                  onRemove={removeFromWatchlist}
                  isLoading={isLoading}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  ← Trước
                </button>

                {/* Page Numbers */}
                <div className="flex gap-1">
                  {[...Array(totalPages)].map((_, idx) => {
                    const pageNum = idx + 1;
                    // Show pagination smartly
                    if (totalPages <= 5) {
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-3 py-2 rounded-lg transition-colors ${
                            currentPage === pageNum
                              ? 'bg-yellow-500 text-black font-bold'
                              : 'bg-gray-800 text-white hover:bg-gray-700'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                    // For more pages, show ellipsis logic
                    if (
                      pageNum === 1 ||
                      pageNum === totalPages ||
                      (pageNum >= currentPage - 1 && pageNum <= currentPage + 1)
                    ) {
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-3 py-2 rounded-lg transition-colors ${
                            currentPage === pageNum
                              ? 'bg-yellow-500 text-black font-bold'
                              : 'bg-gray-800 text-white hover:bg-gray-700'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                    if (pageNum === currentPage - 2 || pageNum === currentPage + 2) {
                      return (
                        <span key={pageNum} className="text-gray-500">
                          ...
                        </span>
                      );
                    }
                    return null;
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Sau →
                </button>
              </div>
            )}

            {/* Stats */}
            <div className="mt-8 text-center text-gray-400 text-sm">
              Hiển thị {startIdx + 1}-{Math.min(endIdx, watchlist.length)} của {watchlist.length} phim
            </div>
          </>
        )}
      </div>
    </div>
  );
};
