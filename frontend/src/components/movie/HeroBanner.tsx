import { useState } from 'react';
import type { OmdbSearchItem } from '@/types/movie';

interface HeroBannerProps {
  movie: OmdbSearchItem | null;
  isLoading?: boolean;
}

export const HeroBanner = ({ movie }: HeroBannerProps) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative w-full h-[500px] bg-gradient-to-b from-blue-900 to-slate-900 overflow-hidden group pt-16">
      {/* Background Poster - Subtle */}
      <div className="absolute inset-0">
        {movie?.Poster && movie.Poster !== 'N/A' && !imageError ? (
          <>
            <img
              src={movie.Poster}
              alt={movie.Title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-300 blur-sm"
            />
          </>
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/80" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-between px-6 sm:px-12 lg:px-20">
        {/* Left: Logo & Text */}
        <div className="max-w-2xl">
          {/* OMDb Logo */}
          <div className="mb-8">
            <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 px-8 py-4 rounded-lg shadow-lg transform hover:scale-105 transition-transform">
              <span className="text-4xl font-black text-blue-900">OMDb</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-lg whitespace-nowrap">
            Khám phá nhiều bộ phim tuyệt vời
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-gray-300 mb-6 max-w-lg">
            Khám phá hàng triệu bộ phim và chương trình truyền hình. Tìm kiếm, đánh giá và chia sẻ những bộ phim yêu thích của bạn.
          </p>
        </div>
      </div>

      {/* Gradient Overlay at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent" />
    </div>
  );
};
