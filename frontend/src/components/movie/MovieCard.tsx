import { Link } from 'react-router-dom';
import { useState } from 'react';
import type { OmdbSearchItem } from '@/types/movie';

interface MovieCardProps {
  movie: OmdbSearchItem;
  className?: string;
}

export const MovieCard = ({ movie, className = '' }: MovieCardProps) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className={`group flex flex-col bg-gradient-to-br from-slate-800 to-blue-900 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-blue-800/50 ${className}`}
    >
      {/* Poster */}
      <div className="relative w-full h-64 bg-blue-950 overflow-hidden">
        {movie.Poster && movie.Poster !== 'N/A' && !imageError ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 to-slate-900">
            <div className="text-center">
              <span className="text-gray-400 text-sm">📽️</span>
              <p className="text-gray-500 text-xs mt-2">No Poster</p>
            </div>
          </div>
        )}

        {/* Type Badge */}
        <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
          {movie.Type.toUpperCase()}
        </div>

        {/* Year Badge */}
        <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {movie.Year}
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <h3 className="text-white font-semibold line-clamp-2 group-hover:text-yellow-400 transition-colors">
          {movie.Title}
        </h3>
        
        <div className="mt-2 text-gray-400 text-xs">
          <p>{movie.Type}</p>
        </div>

        {/* IMDb ID for reference */}
        <div className="mt-2 text-gray-500 text-xs">
          ID: {movie.imdbID}
        </div>
      </div>
    </Link>
  );
};
