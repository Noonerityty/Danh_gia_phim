import { useState } from 'react';
import { ThumbsUp, ThumbsDown, Trash2, Edit2 } from 'lucide-react';
import type { Review } from '@/types';

interface ReviewItemProps {
  review: Review;
  currentUserId?: string;
  onLike: (reviewId: string) => Promise<void>;
  onDislike: (reviewId: string) => Promise<void>;
  onDelete?: (reviewId: string) => Promise<void>;
  onEdit?: (review: Review) => void;
  isLoading?: boolean;
}

export const ReviewItem = ({
  review,
  currentUserId,
  onLike,
  onDislike,
  onDelete,
  onEdit,
  isLoading = false,
}: ReviewItemProps) => {
  const [isLiking, setIsLiking] = useState(false);
  const [isDisliking, setIsDisliking] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwner = currentUserId === review.userId;

  const handleLike = async () => {
    try {
      setIsLiking(true);
      await onLike(review.id);
    } finally {
      setIsLiking(false);
    }
  };

  const handleDislike = async () => {
    try {
      setIsDisliking(true);
      await onDislike(review.id);
    } finally {
      setIsDisliking(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Bạn có chắc muốn xóa đánh giá này?')) {
      try {
        setIsDeleting(true);
        await onDelete?.(review.id);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Vừa mới';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    
    return date.toLocaleDateString('vi-VN');
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} className={star <= rating ? 'text-yellow-400' : 'text-gray-500'}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-4 border border-gray-700 hover:border-gray-600 transition-colors">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div>
              <p className="text-white font-semibold">{review.user?.username || 'Người dùng'}</p>
              <p className="text-gray-400 text-sm">{formatDate(review.createdAt)}</p>
            </div>
          </div>
          <div className="mb-2">{renderStars(review.rating)}</div>
        </div>

        {/* Actions */}
        {isOwner && (
          <div className="flex gap-2">
            <button
              onClick={() => onEdit?.(review)}
              className="text-gray-400 hover:text-yellow-500 transition-colors p-2"
              title="Chỉnh sửa"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting || isLoading}
              className="text-gray-400 hover:text-red-500 transition-colors p-2 disabled:opacity-50"
              title="Xóa"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Title */}
      <h4 className="text-lg font-bold text-white mb-2">{review.title}</h4>

      {/* Content */}
      <p className="text-gray-300 mb-4 leading-relaxed">{review.content}</p>

      {/* Reactions */}
      <div className="flex gap-4 pt-4 border-t border-gray-700">
        <button
          onClick={handleLike}
          disabled={isLiking || isLoading}
          className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-colors disabled:opacity-50"
        >
          <ThumbsUp className="w-4 h-4" />
          <span className="text-sm">{review.likes}</span>
        </button>
        <button
          onClick={handleDislike}
          disabled={isDisliking || isLoading}
          className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors disabled:opacity-50"
        >
          <ThumbsDown className="w-4 h-4" />
          <span className="text-sm">{review.dislikes}</span>
        </button>
      </div>
    </div>
  );
};
