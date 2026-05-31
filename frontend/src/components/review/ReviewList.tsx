import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ReviewItem } from './ReviewItem';
import type { Review } from '@/types';

interface ReviewListProps {
  reviews: Review[];
  currentUserId?: string;
  onLike: (reviewId: string) => Promise<void>;
  onDislike: (reviewId: string) => Promise<void>;
  onDelete?: (reviewId: string) => Promise<void>;
  onEdit?: (review: Review) => void;
  isLoading?: boolean;
  totalReviews?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  itemsPerPage?: number;
}

export const ReviewList = ({
  reviews,
  currentUserId,
  onLike,
  onDislike,
  onDelete,
  onEdit,
  isLoading = false,
  totalReviews = 0,
  currentPage = 1,
  onPageChange,
  itemsPerPage = 10,
}: ReviewListProps) => {
  const totalPages = Math.ceil(totalReviews / itemsPerPage) || 1;

  if (reviews.length === 0 && !isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">Chưa có đánh giá nào</p>
        <p className="text-gray-500 text-sm mt-2">Hãy là người đầu tiên viết đánh giá!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center py-12">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
        </div>
      )}

      {/* Reviews List */}
      {!isLoading && reviews.length > 0 && (
        <div className="mb-8">
          {reviews.map((review) => (
            <ReviewItem
              key={review.id}
              review={review}
              currentUserId={currentUserId}
              onLike={onLike}
              onDislike={onDislike}
              onDelete={onDelete}
              onEdit={onEdit}
              isLoading={isLoading}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-700">
          <div className="text-gray-400 text-sm">
            Trang {currentPage} của {totalPages} ({totalReviews} đánh giá)
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onPageChange?.(currentPage - 1)}
              disabled={currentPage === 1 || isLoading}
              className="flex items-center gap-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Trước
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => onPageChange?.(pageNum)}
                    disabled={isLoading}
                    className={`px-3 py-2 rounded-lg transition-colors ${
                      currentPage === pageNum
                        ? 'bg-yellow-500 text-black font-bold'
                        : 'bg-gray-800 text-white hover:bg-gray-700'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onPageChange?.(currentPage + 1)}
              disabled={currentPage === totalPages || isLoading}
              className="flex items-center gap-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              Sau
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
