import { User, Mail, Calendar, Award } from 'lucide-react';
import type { UserProfileResponse } from '@/types';

interface ProfileHeaderProps {
  profile: UserProfileResponse;
  onEditClick: () => void;
}

export const ProfileHeader = ({ profile, onEditClick }: ProfileHeaderProps) => {
  const avatarUrl = profile.profile?.avatarUrl || '';
  const fullName = profile.profile?.fullName || profile.username;
  const bio = profile.profile?.bio || 'Người yêu điện ảnh';

  return (
    <div className="bg-gradient-to-r from-gray-900 to-black py-12 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:gap-8">
          {/* Avatar */}
          <div className="flex-shrink-0 mb-6 md:mb-0">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-500 to-red-500 p-1 inline-block">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={fullName}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center">
                  <User className="w-16 h-16 text-gray-500" />
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-white mb-2">{fullName}</h1>
            <p className="text-xl text-gray-300 mb-4">{bio}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Username */}
              <div className="flex items-center gap-3 text-gray-300">
                <User className="w-5 h-5 text-yellow-500" />
                <span>@{profile.username}</span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-yellow-500" />
                <span className="truncate">{profile.email}</span>
              </div>

              {/* Role */}
              <div className="flex items-center gap-3 text-gray-300">
                <Award className="w-5 h-5 text-yellow-500" />
                <span className="capitalize">{profile.role.toLowerCase() === 'user' ? 'Thành viên' : profile.role}</span>
              </div>
            </div>

            {/* Edit Button */}
            <button
              onClick={onEditClick}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 px-8 rounded-lg transition-colors"
            >
              Chỉnh sửa hồ sơ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
