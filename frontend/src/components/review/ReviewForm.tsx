import { useState } from 'react';
import { Star } from 'lucide-react';
import type { CreateReviewRequest } from '@/types';

interface ReviewFormProps {
  imdbId: string;
  onSubmit: (review: CreateReviewRequest) => Promise<void>;
  isLoading?: boolean;
  isAuthenticated: boolean;
  onAuthRequired?: () => void;
}

export const ReviewForm = ({
  imdbId,
  onSubmit,
  isLoading = false,
  isAuthenticated,
  onAuthRequired,
}: ReviewFormProps) => {
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      onAuthRequired?.();
      return;
    }

    if (!content.trim()) {
      setError('Vui lòng nhập nội dung đánh giá');
      return;
    }

    if (content.trim().length < 10) {
      setError('Nội dung đánh giá phải có ít nhất 10 ký tự');
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await onSubmit({
        imdbId,
        content: content.trim(),
        rating,
      });
      setContent('');
      setRating(5);
    } catch (err: any) {
      // Parse error message from API
      let errorMessage = 'Không thể tạo đánh giá';
      
      // Check if it's an axios error with response
      if (err.response?.data) {
        // Try different error response formats
        if (typeof err.response.data === 'string') {
          errorMessage = err.response.data;
        } else if (err.response.data.detail) {
          errorMessage = err.response.data.detail;
        } else if (err.response.data.message) {
          errorMessage = err.response.data.message;
        }
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 mb-8">
        <div className="text-center">
          <p className="text-gray-300 mb-4">Vui lòng đăng nhập để viết đánh giá</p>
          <button
            onClick={onAuthRequired}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-2 rounded-lg transition-colors"
          >
            Đăng nhập
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-8">
      <h3 className="text-xl font-bold text-white mb-4">Viết đánh giá của bạn</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Star Rating */}
        <div>
          <label className="block text-sm font-semibold text-gray-300 mb-2">Đánh giá</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-600'
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-400 mt-1">{rating}/5 sao</p>
        </div>

        {/* Content */}
        <div>
          <label htmlFor="content" className="block text-sm font-semibold text-gray-300 mb-2">
            Nội dung
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Chia sẻ suy nghĩ của bạn về bộ phim..."
            rows={5}
            className="w-full bg-gray-700 border border-gray-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-colors resize-none"
            disabled={isSubmitting || isLoading}
          />
          <p className="text-xs text-gray-400 mt-1">
            {content.length} ký tự
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-900/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || isLoading}
          className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-black font-bold py-3 rounded-lg transition-colors"
        >
          {isSubmitting || isLoading ? 'Đang gửi...' : 'Gửi đánh giá'}
        </button>
      </form>
    </div>
  );
};
