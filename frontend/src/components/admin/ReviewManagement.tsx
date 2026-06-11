import { useState, useEffect } from 'react';
import { Search, Trash2, RotateCcw, AlertCircle } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import type { AdminReview } from '@/types';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorAlert } from '@/components/common/ErrorAlert';
import { ConfirmModal } from '@/components/common/ConfirmModal';

export const ReviewManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ACTIVE' | 'DELETED'>('ALL');
  const [movieId, setMovieId] = useState('');
  const [userId, setUserId] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    type: 'delete' | 'restore';
    reviewId: string;
    title: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const queryClient = useQueryClient();

  // Track which filter is active
  const [filterType, setFilterType] = useState<'none' | 'movie' | 'user'>('none');

  const {
    data: reviews = [],
    isLoading,
    isError,
    error: queryError,
    refetch,
  } = useQuery({
    queryKey: [
      'admin-reviews',
      { movieId, userId, filterType },
    ],
    queryFn: async () => {
      if (filterType === 'movie' && movieId.trim()) {
        return adminService.getReviewsForMovie(movieId);
      } else if (filterType === 'user' && userId.trim()) {
        return adminService.getReviewsByUser(userId);
      }
      return [];
    },
    enabled: filterType !== 'none',
  });

  // Mutations
  const deleteMutation = useMutation({
    mutationFn: adminService.deleteReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] });
      setShowConfirmModal(false);
      setConfirmAction(null);
    },
    onError: (err) => {
      setError(
        err instanceof Error ? err.message : 'Lỗi xóa đánh giá'
      );
    },
  });

  const restoreMutation = useMutation({
    mutationFn: adminService.restoreReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] });
      setShowConfirmModal(false);
      setConfirmAction(null);
    },
    onError: (err) => {
      setError(
        err instanceof Error ? err.message : 'Lỗi khôi phục đánh giá'
      );
    },
  });

  // Filter logic
  const filteredReviews = reviews.filter((review) => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      review.username.toLowerCase().includes(searchLower) ||
      review.movieTitle.toLowerCase().includes(searchLower) ||
      review.content.toLowerCase().includes(searchLower);

    const matchesStatus =
      filterStatus === 'ALL' ||
      (filterStatus === 'ACTIVE' && review.isActive) ||
      (filterStatus === 'DELETED' && !review.isActive);

    return matchesSearch && matchesStatus;
  });

  const handleSearchByMovie = (e: React.FormEvent) => {
    e.preventDefault();
    if (movieId.trim()) {
      setFilterType('movie');
      setUserId('');
      setSearchTerm('');
    }
  };

  const handleSearchByUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (userId.trim()) {
      setFilterType('user');
      setMovieId('');
      setSearchTerm('');
    }
  };

  const handleClearFilter = () => {
    setFilterType('none');
    setMovieId('');
    setUserId('');
    setSearchTerm('');
    setFilterStatus('ALL');
  };

  const handleDelete = (review: AdminReview) => {
    setConfirmAction({
      type: 'delete',
      reviewId: review.id,
      title: `Xóa đánh giá: "${review.movieTitle}"`,
    });
    setShowConfirmModal(true);
  };

  const handleRestore = (review: AdminReview) => {
    setConfirmAction({
      type: 'restore',
      reviewId: review.id,
      title: `Khôi phục đánh giá: "${review.movieTitle}"`,
    });
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    if (!confirmAction) return;

    if (confirmAction.type === 'delete') {
      deleteMutation.mutate(confirmAction.reviewId);
    } else {
      restoreMutation.mutate(confirmAction.reviewId);
    }
  };

  if (isLoading && filterType !== 'none') {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Quản lý Đánh giá
        </h1>
        <p className="text-gray-400">
          Quản lý, duyệt duyệt và xóa các đánh giá phim
        </p>
      </div>

      {/* Error Alert */}
      {(error || (isError && queryError)) && (
        <ErrorAlert
          message={error || (queryError instanceof Error ? queryError.message : 'Lỗi tải dữ liệu')}
          onClose={() => setError(null)}
          className="mb-6"
        />
      )}

      {/* Search Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Search by Movie */}
        <form onSubmit={handleSearchByMovie} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Tìm kiếm theo bộ phim
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Nhập ID phim (IMDb)..."
              value={movieId}
              onChange={(e) => setMovieId(e.target.value)}
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500"
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Tìm
            </button>
          </div>
        </form>

        {/* Search by User */}
        <form onSubmit={handleSearchByUser} className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Tìm kiếm theo người dùng
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Nhập ID người dùng..."
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500"
            />
            <button
              type="submit"
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Tìm
            </button>
          </div>
        </form>
      </div>

      {/* Filters - Only show when we have results */}
      {filterType !== 'none' && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex-1">
              <p className="text-gray-400 text-sm mb-2">
                {filterType === 'movie' ? `Bộ phim: ${movieId}` : `Người dùng: ${userId}`}
              </p>
              <p className="text-white font-medium">
                Tìm thấy {filteredReviews.length} đánh giá
              </p>
            </div>

            <div className="flex gap-4 w-full md:w-auto">
              <select
                value={filterStatus}
                onChange={(e) =>
                  setFilterStatus(e.target.value as any)
                }
                className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
              >
                <option value="ALL">Tất cả Trạng thái</option>
                <option value="ACTIVE">Hoạt động</option>
                <option value="DELETED">Đã xóa</option>
              </select>

              <button
                onClick={handleClearFilter}
                className="bg-gray-700 hover:bg-gray-600 text-white font-medium px-4 py-2 rounded-lg transition-colors"
              >
                Xóa bộ lọc
              </button>
            </div>
          </div>
        </div>
      )}

      {/* No Filter State */}
      {filterType === 'none' && (
        <div className="bg-gray-800 border border-dashed border-gray-600 rounded-lg p-12 text-center">
          <AlertCircle className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <p className="text-gray-400 mb-2">
            Sử dụng bộ tìm kiếm phía trên để xem các đánh giá
          </p>
          <p className="text-gray-500 text-sm">
            Bạn có thể tìm kiếm theo bộ phim hoặc người dùng
          </p>
        </div>
      )}

      {/* Reviews List */}
      {filterType !== 'none' && filteredReviews.length > 0 && (
        <div className="space-y-4">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-colors"
            >
              <div className="flex justify-between items-start gap-4 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-bold text-white">
                      {review.movieTitle}
                    </h3>
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                        review.isActive
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-red-500/20 text-red-300'
                      }`}
                    >
                      {review.isActive ? 'Hoạt động' : 'Đã xóa'}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">
                    Người dùng: <span className="text-white">{review.username}</span>
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-yellow-500 font-semibold">
                      ⭐ {review.rating}/5
                    </span>
                    <span className="text-gray-500 text-sm">
                      {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {review.isActive ? (
                    <button
                      onClick={() => handleDelete(review)}
                      className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/20 rounded transition-colors"
                      title="Xóa"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleRestore(review)}
                      className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-900/20 rounded transition-colors"
                      title="Khôi phục"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              <p className="text-gray-300 mb-2">{review.content}</p>

              <div className="text-xs text-gray-500">
                ID: {review.id}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filterType !== 'none' && filteredReviews.length === 0 && (
        <div className="bg-gray-800 border border-dashed border-gray-600 rounded-lg p-12 text-center">
          <p className="text-gray-400">
            Không tìm thấy đánh giá nào
          </p>
        </div>
      )}

      {/* Confirm Modal */}
      {showConfirmModal && confirmAction && (
        <ConfirmModal
          title={confirmAction.title}
          message={
            confirmAction.type === 'delete'
              ? 'Bạn có chắc muốn xóa đánh giá này? Nó sẽ không được hiển thị cho người dùng.'
              : 'Bạn có chắc muốn khôi phục đánh giá này?'
          }
          isLoading={deleteMutation.isPending || restoreMutation.isPending}
          onConfirm={handleConfirm}
          onCancel={() => {
            setShowConfirmModal(false);
            setConfirmAction(null);
          }}
          confirmText={
            confirmAction.type === 'delete' ? 'Xóa' : 'Khôi phục'
          }
          isDestructive={confirmAction.type === 'delete'}
        />
      )}
    </div>
  );
};
