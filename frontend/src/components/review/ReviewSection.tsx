import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { ReviewForm } from './ReviewForm';
import { ReviewList } from './ReviewList';
import { reviewService } from '@/services/reviewService';
import { getMockReviewsByMovieId, addMockReview } from '@/data/mockReviews';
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
  }, [movieId, currentPage]);

  const fetchReviews = async () => {
    try {
      setIsLoading(true);
      const response = await reviewService.getByMovieId(movieId, currentPage);
      setReviews(response.data.data);
      setTotalReviews(response.data.total);
    } catch (err) {
      console.warn('Backend review API not available, using mock data:', err);
      // Fallback to mock data
      const mockData = getMockReviewsByMovieId(movieId, currentPage);
      setReviews(mockData.data);
      setTotalReviews(mockData.total);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitReview = async (data: CreateReviewRequest) => {
    try {
      setIsSubmitting(true);
      if (editingReview) {
        try {
          await reviewService.update(editingReview.id, data);
        } catch (err) {
          console.warn('Backend review update not available, using mock data');
          // Mock update: just use mock data
        }
      } else {
        try {
          await reviewService.create(data);
        } catch (err) {
          console.warn('Backend review creation not available, using mock data');
          // Use mock data: add review to mock store
          if (currentUserId) {
            addMockReview(movieId, {
              ...data,
              userId: currentUserId,
              user: {
                id: currentUserId,
                username: 'You',
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUserId}`,
              },
              likes: 0,
              dislikes: 0,
            });
          }
        }
      }
      setEditingReview(null);
      setCurrentPage(1);
      await fetchReviews();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (reviewId: string) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await reviewService.like(reviewId);
      await fetchReviews();
    } catch (err) {
      console.warn('Backend like not available, using mock data');
      // Mock like: update local state
      setReviews(prev =>
        prev.map(r =>
          r.id === reviewId ? { ...r, likes: r.likes + 1 } : r
        )
      );
    }
  };

  const handleDislike = async (reviewId: string) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await reviewService.dislike(reviewId);
      await fetchReviews();
    } catch (err) {
      console.warn('Backend dislike not available, using mock data');
      // Mock dislike: update local state
      setReviews(prev =>
        prev.map(r =>
          r.id === reviewId ? { ...r, dislikes: r.dislikes + 1 } : r
        )
      );
    }
  };

  const handleDelete = async (reviewId: string) => {
    try {
      await reviewService.delete(reviewId);
      setEditingReview(null);
      await fetchReviews();
    } catch (err) {
      console.warn('Backend delete not available, using mock data');
      // Mock delete: remove from local state
      setReviews(prev => prev.filter(r => r.id !== reviewId));
      setTotalReviews(prev => Math.max(0, prev - 1));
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
          {totalReviews > 0 && reviews.length > 0 && reviews[0].id.startsWith('mock-') && (
            <p className="text-yellow-600 text-sm mt-2">💡 Hiển thị dữ liệu mẫu (backend đang phát triển)</p>
          )}
        </div>

        {/* Review Form */}
        <ReviewForm
          movieId={movieId}
          onSubmit={handleSubmitReview}
          isLoading={isSubmitting}
          isAuthenticated={isAuthenticated}
          onAuthRequired={handleAuthRequired}
        />

        {/* Edit Mode Indicator */}
        {editingReview && (
          <div className="bg-blue-900/20 border border-blue-500 text-blue-300 px-6 py-4 rounded-lg mb-6 flex justify-between items-center">
            <span>Đang chỉnh sửa: "{editingReview.title}"</span>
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
          reviews={reviews}
          currentUserId={currentUserId}
          onLike={handleLike}
          onDislike={handleDislike}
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
