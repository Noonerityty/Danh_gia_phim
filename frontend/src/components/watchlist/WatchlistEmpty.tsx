import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';

export const WatchlistEmpty = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-gray-800 p-4 rounded-full">
            <Bookmark className="w-12 h-12 text-gray-500" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          Watchlist của bạn trống
        </h2>

        <p className="text-gray-400 mb-8 max-w-md">
          Hãy khám phá những bộ phim thú vị và thêm chúng vào watchlist để xem sau.
        </p>

        <Link
          to="/search"
          className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-6 py-3 rounded-lg transition-colors"
        >
          🎬 Khám phá phim
        </Link>
      </div>
    </div>
  );
};
