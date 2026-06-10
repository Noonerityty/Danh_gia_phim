import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { ReviewForm } from './ReviewForm';
import { ReviewList } from './ReviewList';
import { reviewService } from '@/services/reviewService';
import type { Review, CreateReviewRequest } from '@/types';

interface ReviewSectionProps {
  movieId: string;
  currentUserId?: string;
  isAuthenticated: boolean;
}

export const ReviewSection = ({
  movieId,
  currentUserId,
  isAuthenticated,
}: ReviewSectionProps) => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalReviews, setTotalReviews] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const itemsPerPage = 10;

  // Load reviews
  useEffect(() => {
    fetchReviews();
  }, [movieId]);

  const fetchReviews = async () => {
    try {
      setIsLoading(true);
      const response = await reviewService.getByMovieId(movieId);
      const data = response.data?.data || [];
      const total = response.data?.total || 0;
      setReviews(data);
      setTotalReviews(total);
      setCurrentPage(1); // Reset to page 1 when fetching new movie
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
      setReviews([]);
      setTotalReviews(0);
    } finally {
      setIsLoading(false);
    }
  };

  // Slice reviews for current page (client-side pagination)
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedReviews = reviews.slice(startIndex, endIndex);

  const handleSubmitReview = async (data: CreateReviewRequest) => {
    try {
      setIsSubmitting(true);
      let createdReview: Review | null = null;
      
      if (editingReview) {
        await reviewService.update(editingReview.id, data);
      } else {
        const response = await reviewService.create(data);
        createdReview = response.data;
      }
      
      setEditingReview(null);
      setCurrentPage(1);
      
      // Optimistic update - add newly created review to UI immediately
      if (createdReview && !editingReview) {
        setReviews(prev => [createdReview, ...prev]);
        setTotalReviews(prev => prev + 1);
      }
      
      // Then refetch to confirm from backend
      await fetchReviews();
    } catch (err) {
      console.error('Failed to submit review:', err);
      throw err; // Rethrow để ReviewForm bắt và hiển thị
    } finally {
      setIsSubmitting(false);
    }
  };



  const handleDelete = async (reviewId: string) => {
    try {
      await reviewService.delete(reviewId);
      setEditingReview(null);
      await fetchReviews();
    } catch (err) {
      console.error('Failed to delete review:', err);
      alert(err instanceof Error ? err.message : 'Lỗi xóa đánh giá');
    }
  };

  const handleEdit = (review: Review) => {
    if (review.userId === currentUserId) {
      setEditingReview(review);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
  };

  const handleAuthRequired = () => {
    navigate('/login');
  };

  return (
    <section id="reviews-section" className="bg-gradient-to-b from-gray-900 to-black py-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare className="w-6 h-6 text-yellow-500" />
            <h2 className="text-3xl font-bold text-white">Đánh giá của khán giả</h2>
          </div>
          <p className="text-gray-400">
            {totalReviews} đánh giá · Chia sẻ ý kiến của bạn về bộ phim
          </p>
        </div>

        {/* Review Form */}
        <ReviewForm
          imdbId={movieId}
          onSubmit={handleSubmitReview}
          isLoading={isSubmitting}
          isAuthenticated={isAuthenticated}
          onAuthRequired={handleAuthRequired}
        />

        {/* Edit Mode Indicator */}
        {editingReview && (
          <div className="bg-blue-900/20 border border-blue-500 text-blue-300 px-6 py-4 rounded-lg mb-6 flex justify-between items-center">
            <span>Đang chỉnh sửa đánh giá...</span>
            <button
              onClick={handleCancelEdit}
              className="text-blue-200 hover:text-blue-100 underline"
            >
              Hủy
            </button>
          </div>
        )}

        {/* Reviews List */}
        <ReviewList
          reviews={paginatedReviews}
          currentUserId={currentUserId}
          onDelete={handleDelete}
          onEdit={handleEdit}
          isLoading={isLoading}
          totalReviews={totalReviews}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          itemsPerPage={itemsPerPage}
        />
      </div>
    </section>
  );
};
