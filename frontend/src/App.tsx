import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ROUTES } from '@/lib/constants';
import { LoginPage } from '@/components/auth/LoginPage';
import { MovieSearchPage, MovieDetailPage } from '@/pages';

// Placeholder pages - sẽ tạo sau
const HomePage = () => <div className="p-8">Home Page</div>;
const RegisterPage = () => <div className="p-8">Register Page</div>;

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
      <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
      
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
            <div className="p-8">My Reviews Page</div>
          </ProtectedRoute>
        }
      />
      <Route
        path={ROUTES.WATCHLIST}
        element={
          <ProtectedRoute>
            <div className="p-8">Watchlist Page</div>
          </ProtectedRoute>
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
