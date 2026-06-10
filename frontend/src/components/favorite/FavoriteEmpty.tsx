import { Heart, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FavoriteEmpty = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="mb-6">
        <Heart className="w-20 h-20 text-gray-600 stroke-1" />
      </div>
      
      <h2 className="text-2xl font-bold text-white mb-2">Danh sách yêu thích trống</h2>
      <p className="text-gray-400 text-center mb-8 max-w-md">
        Bạn chưa thêm bộ phim nào vào yêu thích. Hãy tìm kiếm và thêm những bộ phim bạn thích!
      </p>

      <Link
        to="/search"
        className="flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-lg transition-colors duration-200 shadow-lg"
      >
        <Search className="w-5 h-5" />
        Tìm kiếm phim
      </Link>
    </div>
  );
};
