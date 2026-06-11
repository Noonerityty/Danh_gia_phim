import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ROUTES } from '@/lib/constants';
import { LoginPage } from '@/components/auth/LoginPage';
import { SignUpPage } from '@/components/auth/SignUpPage';
import { MovieSearchPage, MovieDetailPage, WatchlistPage, FavoritesPage, UserProfilePage, AdminPage, AdminUsersPage, AdminReviewsPage } from '@/pages';
import { AdminProtectedRoute } from '@/components/admin/AdminProtectedRoute';

// Placeholder pages - sẽ tạo sau
const HomePage = () => <div className="p-8">Home Page</div>;

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="p-8">Loading...</div>;
  }

  return isAuthenticated ? <>{children}</> : <Navigate to={ROUTES.LOGIN} />;
}

function RootRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="p-8">Loading...</div>;
  }

  return isAuthenticated ? <Navigate to={ROUTES.HOME} /> : <LoginPage />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRoute />} />
      <Route path={ROUTES.HOME} element={
        <ProtectedRoute>
          <MovieSearchPage />
        </ProtectedRoute>
      } />
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.REGISTER} element={<SignUpPage />} />
      
      {/* Movie Routes */}
      <Route
        path={ROUTES.SEARCH}
        element={
          <ProtectedRoute>
            <MovieSearchPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/movie/:id"
        element={
          <ProtectedRoute>
            <MovieDetailPage />
          </ProtectedRoute>
        }
      />
      
      {/* Protected routes */}
      <Route
        path={ROUTES.MY_REVIEWS}
        element={
          <ProtectedRoute>
            <div className="p-8">Trang Đánh giá của tôi</div>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.WATCHLIST}
        element={
          <ProtectedRoute>
            <WatchlistPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.FAVORITES}
        element={
          <ProtectedRoute>
            <FavoritesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.PROFILE}
        element={
          <ProtectedRoute>
            <UserProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminPage />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminProtectedRoute>
            <AdminUsersPage />
          </AdminProtectedRoute>
        }
      />
      <Route
        path="/admin/reviews"
        element={
          <AdminProtectedRoute>
            <AdminReviewsPage />
          </AdminProtectedRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App
