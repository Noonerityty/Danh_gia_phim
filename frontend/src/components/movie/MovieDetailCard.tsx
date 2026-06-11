import type { OmdbMovie } from '@/types/movie';

interface MovieDetailCardProps {
  movie: OmdbMovie;
}

export const MovieDetailCard = ({ movie }: MovieDetailCardProps) => {
  const parseRuntime = () => {
    const match = movie.Runtime.match(/\d+/);
    return match ? `${match[0]} min` : movie.Runtime;
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 space-y-4">
      {/* Title & Year */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {movie.Title}
        </h1>
        <div className="flex flex-wrap gap-3 text-gray-400 text-sm">
          <span>{movie.Year}</span>
          {movie.Runtime !== 'N/A' && (
            <>
              <span>•</span>
              <span>{parseRuntime()}</span>
            </>
          )}
          {movie.Rated !== 'N/A' && (
            <>
              <span>•</span>
              <span className="bg-yellow-500 text-black px-2 py-1 rounded font-semibold">
                {movie.Rated}
              </span>
            </>
          )}
          {movie.Type !== 'N/A' && (
            <>
              <span>•</span>
              <span>{movie.Type}</span>
            </>
          )}
        </div>
      </div>

      {/* Genre */}
      {movie.Genre && movie.Genre !== 'N/A' && (
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-1">Thể loại</h3>
          <div className="flex flex-wrap gap-2">
            {movie.Genre.split(',').map((genre, idx) => (
              <span key={idx} className="bg-gray-700 text-gray-300 px-3 py-1 rounded text-sm">
                {genre.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Plot */}
      {movie.Plot && movie.Plot !== 'N/A' && (
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-2">Nội dung phim</h3>
          <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
        </div>
      )}

      {/* Director */}
      {movie.Director && movie.Director !== 'N/A' && (
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-1">Đạo diễn</h3>
          <p className="text-white">{movie.Director}</p>
        </div>
      )}

      {/* Actors */}
      {movie.Actors && movie.Actors !== 'N/A' && (
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-1">Diễn viên</h3>
          <p className="text-gray-300">{movie.Actors}</p>
        </div>
      )}

      {/* Writer */}
      {movie.Writer && movie.Writer !== 'N/A' && (
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-1">Người sáng tác</h3>
          <p className="text-gray-300">{movie.Writer}</p>
        </div>
      )}

      {/* Production */}
      {movie.Production && movie.Production !== 'N/A' && (
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-1">Công ty sản xuất</h3>
          <p className="text-gray-300">{movie.Production}</p>
        </div>
      )}

      {/* Country & Language */}
      <div className="grid grid-cols-2 gap-4 pt-2">
        {movie.Country && movie.Country !== 'N/A' && (
          <div>
            <h3 className="text-gray-400 text-sm font-semibold mb-1">Quốc gia</h3>
            <p className="text-gray-300">{movie.Country}</p>
          </div>
        )}
        {movie.Language && movie.Language !== 'N/A' && (
          <div>
            <h3 className="text-gray-400 text-sm font-semibold mb-1">Ngôn ngữ</h3>
            <p className="text-gray-300">{movie.Language}</p>
          </div>
        )}
      </div>

      {/* Awards */}
      {movie.Awards && movie.Awards !== 'N/A' && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded p-3">
          <h3 className="text-gray-400 text-sm font-semibold mb-2">Giải thưởng</h3>
          <p className="text-yellow-300 text-sm">{movie.Awards}</p>
        </div>
      )}
    </div>
  );
};
