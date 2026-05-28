import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';
import type { OmdbSearchItem } from '@/types/movie';

interface TrendingMoviesCarouselProps {
  movies: OmdbSearchItem[];
  title: string;
  isLoading?: boolean;
}

export const TrendingMoviesCarousel = ({ 
  movies, 
  title, 
  isLoading = false 
}: TrendingMoviesCarouselProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 10
      );
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 500);
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-blue-900">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8 flex items-center gap-3">
          {title}
        </h2>

        {/* Carousel Container */}
        <div className="relative">
          {/* Left Button */}
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-200 backdrop-blur"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Movies Scroll Container */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScroll}
            className="flex overflow-x-auto gap-4 pb-4 scroll-smooth"
            style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none' }}
          >
            {isLoading ? (
              // Loading skeleton
              Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-48 h-72 bg-gray-700 rounded-lg animate-pulse"
                />
              ))
            ) : movies.length > 0 ? (
              movies.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="flex-shrink-0 w-48"
                >
                  <MovieCard movie={movie} />
                </div>
              ))
            ) : (
              <div className="w-full py-8 text-center text-gray-400">
                No movies available
              </div>
            )}
          </div>

          {/* Right Button */}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-200 backdrop-blur"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      {/* Hide scrollbar */}
      <style>{`
        div[style*="scroll-smooth"]::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};
