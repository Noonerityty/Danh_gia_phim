import { useState, useEffect } from 'react';
import { Camera, X } from 'lucide-react';
import type { UpdateProfileRequest, UserProfileResponse } from '@/types';

interface ProfileFormProps {
  profile: UserProfileResponse;
  onSubmit: (data: UpdateProfileRequest) => Promise<void>;
  isLoading: boolean;
  onCancel: () => void;
}

const GENRES = [
  'Hành động',
  'Phiêu lưu',
  'Hài hước',
  'Phim tài liệu',
  'Chính kịch',
  'Gia đình',
  'Giả tưởng',
  'Kinh dị',
  'Thần bí',
  'Lãng mạn',
  'Khoa học viễn tưởng',
  'Gây cấn',
];

export const ProfileForm = ({
  profile,
  onSubmit,
  isLoading,
  onCancel,
}: ProfileFormProps) => {
  const [formData, setFormData] = useState<UpdateProfileRequest>({
    fullName: profile.profile?.fullName || '',
    bio: profile.profile?.bio || '',
    avatarUrl: profile.profile?.avatarUrl || '',
    favoriteGenres: profile.profile?.favoriteGenres || [],
    preferences: {
      language: profile.profile?.preferences?.language || 'vi',
      emailNotifications:
        profile.profile?.preferences?.emailNotifications ?? true,
      pushNotifications:
        profile.profile?.preferences?.pushNotifications ?? true,
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName?.trim()) {
      newErrors.fullName = 'Vui lòng nhập tên đầy đủ';
    }
    if (formData.fullName && formData.fullName.length > 100) {
      newErrors.fullName = 'Tên đầy đủ không vượt quá 100 ký tự';
    }
    if (formData.bio && formData.bio.length > 500) {
      newErrors.bio = 'Bio không vượt quá 500 ký tự';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  const handleGenreToggle = (genre: string) => {
    setFormData(prev => ({
      ...prev,
      favoriteGenres: prev.favoriteGenres?.includes(genre)
        ? prev.favoriteGenres.filter(g => g !== genre)
        : [...(prev.favoriteGenres || []), genre],
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Avatar Section */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Camera className="w-5 h-5 text-yellow-500" />
          Avatar
        </h3>

        <div className="space-y-4">
          {/* Avatar Preview */}
          {formData.avatarUrl && (
            <div className="flex items-center gap-4">
              <img
                src={formData.avatarUrl}
                alt="Preview"
                className="w-24 h-24 rounded-full object-cover border-2 border-yellow-500"
              />
              <button
                type="button"
                onClick={() =>
                  setFormData(prev => ({ ...prev, avatarUrl: '' }))
                }
                className="text-red-400 hover:text-red-300 flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Xóa
              </button>
            </div>
          )}

          <input
            type="url"
            placeholder="URL ảnh đại diện (https://...)"
            value={formData.avatarUrl || ''}
            onChange={e =>
              setFormData(prev => ({ ...prev, avatarUrl: e.target.value }))
            }
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
          />
        </div>
      </div>

      {/* Basic Info Section */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Thông tin cơ bản
        </h3>

        <div className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tên đầy đủ *
            </label>
            <input
              type="text"
              value={formData.fullName || ''}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  fullName: e.target.value,
                }))
              }
              className={`w-full px-4 py-2 bg-gray-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none ${
                errors.fullName && submitted
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-700 focus:border-yellow-500'
              }`}
              placeholder="Nhập tên của bạn"
            />
            {errors.fullName && submitted && (
              <p className="text-red-400 text-sm mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tiểu sử
            </label>
            <textarea
              value={formData.bio || ''}
              onChange={e =>
                setFormData(prev => ({ ...prev, bio: e.target.value }))
              }
              rows={4}
              maxLength={500}
              className={`w-full px-4 py-2 bg-gray-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none resize-none ${
                errors.bio && submitted
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-700 focus:border-yellow-500'
              }`}
              placeholder="Viết gì đó về bạn..."
            />
            <div className="flex justify-between items-center mt-2">
              {errors.bio && submitted && (
                <p className="text-red-400 text-sm">{errors.bio}</p>
              )}
              <p className="text-gray-500 text-sm ml-auto">
                {formData.bio?.length || 0}/500
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Favorite Genres Section */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-lg font-semibold text-white mb-4">
          Thể loại yêu thích
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {GENRES.map(genre => (
            <button
              key={genre}
              type="button"
              onClick={() => handleGenreToggle(genre)}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                formData.favoriteGenres?.includes(genre)
                  ? 'bg-yellow-500 text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Preferences Section */}
      <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
        <h3 className="text-lg font-semibold text-white mb-4">Tùy chọn</h3>

        <div className="space-y-4">
          {/* Language */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Ngôn ngữ
            </label>
            <select
              value={formData.preferences?.language || 'vi'}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  preferences: {
                    ...prev.preferences,
                    language: e.target.value,
                  },
                }))
              }
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-yellow-500"
            >
              <option value="vi">Tiếng Việt</option>
              <option value="en">English</option>
              <option value="ja">日本語</option>
            </select>
          </div>

          {/* Notifications */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="emailNotifications"
                checked={
                  formData.preferences?.emailNotifications ?? true
                }
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    preferences: {
                      ...prev.preferences,
                      emailNotifications: e.target.checked,
                    },
                  }))
                }
                className="w-4 h-4 rounded accent-yellow-500 cursor-pointer"
              />
              <label
                htmlFor="emailNotifications"
                className="text-sm text-gray-300 cursor-pointer"
              >
                Nhận thông báo qua email
              </label>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="pushNotifications"
                checked={
                  formData.preferences?.pushNotifications ?? true
                }
                onChange={e =>
                  setFormData(prev => ({
                    ...prev,
                    preferences: {
                      ...prev.preferences,
                      pushNotifications: e.target.checked,
                    },
                  }))
                }
                className="w-4 h-4 rounded accent-yellow-500 cursor-pointer"
              />
              <label
                htmlFor="pushNotifications"
                className="text-sm text-gray-300 cursor-pointer"
              >
                Nhận thông báo push
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          {isLoading ? 'Đang lưu...' : 'Lưu thay đổi'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors border border-gray-700"
        >
          Hủy
        </button>
      </div>
    </form>
  );
};
