import { useState } from 'react';
import { X } from 'lucide-react';
import type { AdminUser } from '@/types/admin';

interface UserEditModalProps {
  user: AdminUser;
  isLoading: boolean;
  onSave: (role: 'USER' | 'ADMIN') => void;
  onClose: () => void;
}

export const UserEditModal: React.FC<UserEditModalProps> = ({
  user,
  isLoading,
  onSave,
  onClose,
}) => {
  const [selectedRole, setSelectedRole] = useState<'USER' | 'ADMIN'>(user.role);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(selectedRole);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-lg max-w-md w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">Chỉnh sửa Vai trò</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <p className="text-sm text-gray-400 mb-2">Người dùng</p>
            <p className="text-white font-medium">{user.username}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400 mb-2">Email</p>
            <p className="text-gray-300">{user.email}</p>
          </div>

          <div>
            <label className="text-sm text-gray-300 font-medium block mb-3">
              Vai trò
            </label>
            <div className="space-y-2">
              {['USER', 'ADMIN'].map((role) => (
                <label key={role} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value={role}
                    checked={selectedRole === role}
                    onChange={(e) => setSelectedRole(e.target.value as 'USER' | 'ADMIN')}
                    className="w-4 h-4"
                  />
                  <span className="text-white">
                    {role === 'ADMIN' ? 'Admin - Quản trị viên' : 'User - Người dùng'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={isLoading || selectedRole === user.role}
              className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-medium py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Đang lưu...' : 'Lưu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
