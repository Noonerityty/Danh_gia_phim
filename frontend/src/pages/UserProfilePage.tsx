import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { Header } from '@/components/common';
import { ProfileHeader, ProfileForm } from '@/components/user';
import { useUserProfile } from '@/hooks/useUserProfile';

export const UserProfilePage = () => {
  const {
    profile,
    isLoading,
    isSaving,
    error,
    successMessage,
    updateProfile,
    clearError,
    clearSuccess,
  } = useUserProfile();

  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
          <p className="text-white mt-4">Đang tải hồ sơ...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-24">
          <div className="text-center">
            <p className="text-gray-400 mb-6">
              Không thể tải hồ sơ của bạn
            </p>
            <Link
              to="/"
              className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Quay về trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    clearError();
    clearSuccess();
  };

  const handleSubmit = async (data: any) => {
    try {
      await updateProfile(data);
      setIsEditing(false);
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <Header />

      {/* Back Button & Messages */}
      <div className="bg-gray-900 border-b border-gray-800 pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-yellow-500 hover:text-yellow-400 mb-4 transition-colors w-fit"
          >
            <ChevronLeft className="w-5 h-5" />
            Quay lại
          </Link>

          {/* Error Alert */}
          {error && (
            <div className="bg-red-900/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg flex items-start gap-3 mb-4">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p>{error}</p>
              </div>
              <button
                onClick={clearError}
                className="text-red-400 hover:text-red-300"
              >
                ✕
              </button>
            </div>
          )}

          {/* Success Alert */}
          {successMessage && (
            <div className="bg-green-900/20 border border-green-500 text-green-300 px-4 py-3 rounded-lg flex items-start gap-3 mb-4">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p>{successMessage}</p>
              </div>
              <button
                onClick={clearSuccess}
                className="text-green-400 hover:text-green-300"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      {!isEditing ? (
        <>
          {/* Profile Header */}
          <ProfileHeader
            profile={profile}
            onEditClick={handleEditClick}
          />

          {/* Profile Stats & Info */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Favorite Genres */}
            {profile.profile?.favoriteGenres &&
              profile.profile.favoriteGenres.length > 0 && (
                <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Thể loại yêu thích
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.profile.favoriteGenres.map(genre => (
                      <span
                        key={genre}
                        className="bg-yellow-500/20 border border-yellow-500 text-yellow-400 px-4 py-2 rounded-lg text-sm font-medium"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </>
      ) : (
        // Edit Mode
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-white mb-8">
            Chỉnh sửa hồ sơ
          </h2>
          <ProfileForm
            profile={profile}
            onSubmit={handleSubmit}
            isLoading={isSaving}
            onCancel={handleCancel}
          />
        </div>
      )}
    </div>
  );
};
