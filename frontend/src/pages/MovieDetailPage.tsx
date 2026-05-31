import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { movieService } from '@/services/movieService';
import type { OmdbMovie } from '@/types/movie';
import { MovieDetailCard, MovieRating, RecommendationsSection } from '@/components/movie';
import { ReviewSection } from '@/components/review';
import { useAuth } from '@/contexts/AuthContext';

export const MovieDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [movie, setMovie] = useState<OmdbMovie | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleScrollToReviews = () => {
    const reviewsSection = document.getElementById('reviews-section');
    if (reviewsSection) {
      reviewsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        setError(null);
        const data = await movieService.getOmdbMovieByImdbId(id);
        setMovie(data);
      } catch (err) {
        console.error('Error fetching movie:', err);
        setError(err instanceof Error ? err.message : 'Failed to load movie details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
          <p className="text-white mt-4">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>

          <div className="bg-red-900/20 border border-red-500 text-red-300 px-6 py-4 rounded-lg">
            {error || 'Movie not found'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section with Poster */}
      <div className="relative">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-70" />

        {/* Content */}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>

          {/* Main Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Poster */}
            <div className="md:col-span-1">
              <div className="sticky top-24">
                {movie.Poster && movie.Poster !== 'N/A' ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full rounded-lg shadow-2xl"
                  />
                ) : (
                  <div className="w-full bg-gray-800 rounded-lg flex items-center justify-center h-96">
                    <span className="text-gray-500">No Poster Available</span>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-6 space-y-3">
                  <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded-lg transition-colors">
                    + Add to Watchlist
                  </button>
                  <button
                    onClick={handleScrollToReviews}
                    className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition-colors"
                  >
                    ⭐ Rate This Movie
                  </button>
                </div>

                {/* Rating Card */}
                <div className="mt-6">
                  <MovieRating movie={movie} />
                </div>
              </div>
            </div>

            {/* Movie Details */}
            <div className="md:col-span-2">
              <MovieDetailCard movie={movie} />
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations Section */}
      <div className="bg-gradient-to-b from-gray-900 to-black py-12 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {id && <RecommendationsSection imdbId={id} limit={6} />}
        </div>
      </div>

      {/* Reviews Section */}
      {id && (
        <ReviewSection
          movieId={id}
          currentUserId={user?.id}
          isAuthenticated={isAuthenticated}
        />
      )}
    </div>
  );
};
