import type { OmdbMovie } from '@/types/movie';

interface MovieRatingProps {
  movie: OmdbMovie;
}

export const MovieRating = ({ movie }: MovieRatingProps) => {
  const imdbRating = parseFloat(movie.imdbRating);
  const metascore = parseInt(movie.Metascore);

  const getRatingColor = (rating: number) => {
    if (rating >= 8) return 'text-green-400';
    if (rating >= 7) return 'text-yellow-400';
    if (rating >= 6) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-4">
      {/* IMDb Rating */}
      <div className="bg-gray-800 rounded-lg p-4">
        <h3 className="text-white font-semibold mb-2">IMDb Rating</h3>
        <div className="flex items-center gap-3">
          <div className={`text-4xl font-bold ${getRatingColor(imdbRating)}`}>
            {imdbRating.toFixed(1)}
          </div>
          <div className="flex flex-col">
            <div className="text-gray-400 text-sm">/{10}</div>
            <div className="text-gray-500 text-xs">
              {movie.imdbVotes.replace(/,/g, '')} votes
            </div>
          </div>
        </div>
      </div>

      {/* Metascore */}
      {movie.Metascore && movie.Metascore !== 'N/A' && (
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-white font-semibold mb-2">Metascore</h3>
          <div className="flex items-center gap-3">
            <div className={`text-4xl font-bold ${getRatingColor(metascore / 10)}`}>
              {metascore}
            </div>
            <div className="flex flex-col">
              <div className="text-gray-400 text-sm">/100</div>
              <div className="text-gray-500 text-xs">Critics Score</div>
            </div>
          </div>
        </div>
      )}

      {/* Other Ratings */}
      {movie.Ratings && movie.Ratings.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4">
          <h3 className="text-white font-semibold mb-3">Other Ratings</h3>
          <div className="space-y-2">
            {movie.Ratings.map((rating, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">{rating.Source}</span>
                <span className="text-yellow-400 font-semibold">{rating.Value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
