import { useState, useEffect } from 'react';
import { Search, Edit2, Trash2, Plus } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '@/services/adminService';
import type { AdminUser } from '@/types';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorAlert } from '@/components/common/ErrorAlert';
import { UserEditModal } from './UserEditModal';
import { ConfirmModal } from '../common/ConfirmModal';

export const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<'ALL' | 'USER' | 'ADMIN'>('ALL');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    type: 'deactivate' | 'reactivate' | 'delete';
    userId: string;
    username: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const {
    data: users = [],
    isLoading,
    isError,
    error: queryError,
  } = useQuery({
    queryKey: ['admin-users'],
    queryFn: adminService.getAllUsers,
  });

  // Mutations
  const updateRoleMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: 'USER' | 'ADMIN' }) =>
      adminService.updateUserRole(id, { role }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      setShowEditModal(false);
      setSelectedUser(null);
    },
    onError: (err) => {
      setError(
        err instanceof Error ? err.message : 'Lỗi cập nhật vai trò'
      );
    },
  });

  const deactivateMutation = useMutation({
    mutationFn: adminService.deactivateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      setShowConfirmModal(false);
      setConfirmAction(null);
    },
    onError: (err) => {
      setError(
        err instanceof Error ? err.message : 'Lỗi vô hiệu hóa người dùng'
      );
    },
  });

  const reactivateMutation = useMutation({
    mutationFn: adminService.reactivateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      setShowConfirmModal(false);
      setConfirmAction(null);
    },
    onError: (err) => {
      setError(
        err instanceof Error ? err.message : 'Lỗi kích hoạt lại người dùng'
      );
    },
  });

  // Filter and search logic
  const filteredUsers = users.filter((user) => {
    // Search filter
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      user.username.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower);

    // Role filter
    const matchesRole = filterRole === 'ALL' || user.role === filterRole;

    // Status filter
    const matchesStatus =
      filterStatus === 'ALL' ||
      (filterStatus === 'ACTIVE' && user.isActive) ||
      (filterStatus === 'INACTIVE' && !user.isActive);

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleEditClick = (user: AdminUser) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleSaveRole = async (newRole: 'USER' | 'ADMIN') => {
    if (!selectedUser) return;
    updateRoleMutation.mutate({ id: selectedUser.id, role: newRole });
  };

  const handleDeactivate = (user: AdminUser) => {
    setConfirmAction({
      type: 'deactivate',
      userId: user.id,
      username: user.username,
    });
    setShowConfirmModal(true);
  };

  const handleReactivate = (user: AdminUser) => {
    setConfirmAction({
      type: 'reactivate',
      userId: user.id,
      username: user.username,
    });
    setShowConfirmModal(true);
  };

  const handleConfirm = () => {
    if (!confirmAction) return;

    if (confirmAction.type === 'deactivate') {
      deactivateMutation.mutate(confirmAction.userId);
    } else if (confirmAction.type === 'reactivate') {
      reactivateMutation.mutate(confirmAction.userId);
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Quản lý Người dùng
        </h1>
        <p className="text-gray-400">
          Quản lý quyền hạn, trạng thái hoạt động của người dùng
        </p>
      </div>

      {/* Error Alert */}
      {(error || (isError && queryError)) && (
        <ErrorAlert
          message={error || (queryError instanceof Error ? queryError.message : 'Lỗi tải dữ liệu')}
          onClose={() => setError(null)}
          className="mb-6"
        />
      )}

      {/* Filters */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm theo tên hoặc email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-yellow-500"
              />
            </div>
          </div>

          {/* Role Filter */}
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value as any)}
            className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          >
            <option value="ALL">Tất cả Vai trò</option>
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </select>

          {/* Status Filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-yellow-500"
          >
            <option value="ALL">Tất cả Trạng thái</option>
            <option value="ACTIVE">Hoạt động</option>
            <option value="INACTIVE">Vô hiệu</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900 border-b border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  Người dùng
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  Vai trò
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-700/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-mono text-gray-500 max-w-xs truncate">
                      {user.id}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-white">
                      {user.username}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">{user.email}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          user.role === 'ADMIN'
                            ? 'bg-purple-500/20 text-purple-300'
                            : 'bg-blue-500/20 text-blue-300'
                        }`}
                      >
                        {user.role === 'ADMIN' ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          user.isActive
                            ? 'bg-green-500/20 text-green-300'
                            : 'bg-red-500/20 text-red-300'
                        }`}
                      >
                        {user.isActive ? 'Hoạt động' : 'Vô hiệu'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditClick(user)}
                          className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        {user.isActive ? (
                          <button
                            onClick={() => handleDeactivate(user)}
                            className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-900/20 rounded transition-colors"
                            title="Vô hiệu hóa"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleReactivate(user)}
                            className="p-2 text-gray-400 hover:text-green-400 hover:bg-green-900/20 rounded transition-colors"
                            title="Kích hoạt"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                    Không tìm thấy người dùng
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {showEditModal && selectedUser && (
        <UserEditModal
          user={selectedUser}
          isLoading={updateRoleMutation.isPending}
          onSave={handleSaveRole}
          onClose={() => {
            setShowEditModal(false);
            setSelectedUser(null);
          }}
        />
      )}

      {showConfirmModal && confirmAction && (
        <ConfirmModal
          title={
            confirmAction.type === 'deactivate'
              ? 'Vô hiệu hóa người dùng'
              : 'Kích hoạt lại người dùng'
          }
          message={`Bạn có chắc muốn ${
            confirmAction.type === 'deactivate' ? 'vô hiệu hóa' : 'kích hoạt lại'
          } người dùng "${confirmAction.username}"?`}
          isLoading={
            deactivateMutation.isPending || reactivateMutation.isPending
          }
          onConfirm={handleConfirm}
          onCancel={() => {
            setShowConfirmModal(false);
            setConfirmAction(null);
          }}
          confirmText={
            confirmAction.type === 'deactivate' ? 'Vô hiệu hóa' : 'Kích hoạt'
          }
          isDestructive={confirmAction.type === 'deactivate'}
        />
      )}
    </div>
  );
};
