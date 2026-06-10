import { AdminLayout, UserManagement } from '@/components/admin';

export const AdminUsersPage: React.FC = () => {
  return (
    <AdminLayout>
      <UserManagement />
    </AdminLayout>
  );
};
