import { MovieCard } from './MovieCard';
import type { OmdbSearchItem } from '@/types/movie';

interface PopularMoviesSectionProps {
  movies: OmdbSearchItem[];
  title: string;
  isLoading?: boolean;
}

export const PopularMoviesSection = ({
  movies,
  title,
  isLoading = false,
}: PopularMoviesSectionProps) => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-3">
          {title}
        </h2>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            // Loading skeleton
            Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-gray-700 rounded-lg h-80 animate-pulse"
              />
            ))
          ) : movies.length > 0 ? (
            movies.map((movie) => (
              <div key={movie.imdbID}>
                <MovieCard movie={movie} />
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-gray-400">
              Không có phim nào có sẵn
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
