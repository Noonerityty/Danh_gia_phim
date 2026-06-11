import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ROUTES } from '@/lib/constants';
import { User } from 'lucide-react';

export const Header = () => {
  const navigate = useNavigate();
  const { user, logout, userRole } = useAuth();

  const handleWatchlistClick = () => {
    navigate(ROUTES.WATCHLIST);
  };

  const handleFavoritesClick = () => {
    navigate(ROUTES.FAVORITES);
  };

  const handleProfileClick = () => {
    navigate(ROUTES.PROFILE);
  };

  const handleAdminClick = () => {
    navigate(ROUTES.ADMIN_DASHBOARD);
  };

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const handleHomeClick = () => {
    navigate(ROUTES.HOME);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-slate-900 to-slate-900/80 border-b border-blue-800/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={handleHomeClick}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 px-3 py-1 rounded-lg shadow-lg">
              <span className="text-2xl font-black text-blue-900">OMDb</span>
            </div>
            <span className="text-white font-semibold hidden sm:inline">Movie Review</span>
          </button>

          {/* Navigation Buttons */}
          <nav className="flex items-center gap-2 sm:gap-4">
            {/* Watchlist Button */}
            <button
              onClick={handleWatchlistClick}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
              </svg>
              <span className="hidden sm:inline">Danh sách xem</span>
            </button>

            {/* Favorites Button */}
            <button
              onClick={handleFavoritesClick}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              <svg
                className="w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.172 15.172a4 4 0 015.656 0l2.83-2.83a6 6 0 00-8.488-8.488l2.83 2.83a4 4 0 010 5.656l-2.83 2.83zm9.9-1.414l-2.83-2.83a4 4 0 00-5.656 0l-2.83 2.83a6 6 0 008.488 8.488l-2.83-2.83a4 4 0 010-5.656z" />
              </svg>
              <span className="hidden sm:inline">Yêu thích</span>
            </button>

            {/* User Profile / Logout */}
            {user && (
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Admin Button - Chỉ hiển thị cho admin */}
                {userRole === 'ADMIN' && (
                  <button
                    onClick={handleAdminClick}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                    </svg>
                    <span className="hidden sm:inline">admin</span>
                  </button>
                )}

                {/* Profile Button */}
                <button
                  onClick={handleProfileClick}
                  className="flex items-center gap-2 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">Hồ sơ</span>
                </button>

                <span className="text-gray-300 text-sm hidden sm:inline">
                  {user.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  <span className="hidden sm:inline">Đăng xuất</span>
                  <span className="sm:hidden">Thoát</span>
                </button>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};
