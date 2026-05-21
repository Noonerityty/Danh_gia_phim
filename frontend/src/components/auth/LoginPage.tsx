import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/contexts/AuthContext';
import { Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Email không hợp lệ'),
  password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      await login(data.email, data.password);
      navigate('/');
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        'Đăng nhập thất bại. Vui lòng thử lại.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center px-4 relative overflow-y-auto" style={{ minHeight: '100vh' }}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10 py-16">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <h2 
              style={{
                fontSize: '70px',
                fontWeight: '900',
                display: 'inline-block',
                background: 'linear-gradient(90deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
                backgroundClip: 'text',
                color: 'transparent',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-2px'
              }}
            >
              IMDb
            </h2>
          </div>
          <h1 className="text-2xl font-bold text-white">Đăng Nhập</h1>
          <p className="mt-2 text-slate-400">
            Vào thế giới phim điện ảnh và đánh giá những bộ phim yêu thích
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                {...register('email')}
                type="email"
                placeholder="Nhập email của bạn"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 transition-all focus:outline-none ${
                  errors.email
                    ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                    : 'border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 text-sm text-red-400">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Mật Khẩu
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                {...register('password')}
                type="password"
                placeholder="Nhập mật khẩu"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 transition-all focus:outline-none ${
                  errors.password
                    ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                    : 'border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                }`}
              />
            </div>
            {errors.password && (
              <p className="mt-1.5 text-sm text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded bg-slate-700 border-slate-600 cursor-pointer"
              />
              <span className="text-slate-400 group-hover:text-slate-300 transition-colors">
                Ghi nhớ tôi
              </span>
            </label>
            <a
              href="#"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Quên mật khẩu?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-600 disabled:to-slate-700 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang xử lý...
              </>
            ) : (
              'Đăng Nhập'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gradient-to-r from-slate-700 to-transparent"></div>
          <span className="text-slate-400 text-sm">Hoặc</span>
          <div className="flex-1 h-px bg-gradient-to-l from-slate-700 to-transparent"></div>
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="py-2.5 px-4 bg-slate-700/50 border border-slate-600 hover:border-slate-500 text-white rounded-lg transition-all flex items-center justify-center gap-2 hover:bg-slate-700/70"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M19.6 10.23c0-.82-.15-1.42-.4-2.05H10v3.72h5.5c-.15.96-.74 2.31-2.04 3.22v2.45h3.16c1.89-1.73 2.98-4.3 2.98-7.34z" />
              <path d="M13.46 15.13c-.83.63-1.9 1.08-3.46 1.08-2.64 0-4.88-1.74-5.68-4.15H1.07v2.52C2.72 19.15 6.17 21 10 21c2.7 0 4.96-.89 6.62-2.64l-3.16-2.44z" />
              <path d="M10 3.88c1.88 0 3.13.72 3.86 1.32l2.83-2.8C14.96 1.33 12.7 0 10 0 6.17 0 2.72 1.85 1.07 4.72v2.52h5.26c.8-2.41 3.04-4.15 5.68-4.15z" />
              <path d="M10 10c-1.46 0-2.48.6-3.12 1.44l-2.96-2.96c1.62-1.56 3.87-2.53 6.08-2.53 3.71 0 6.87 1.54 8.62 4.35l-3.16 2.45c-.82-1.05-2.04-1.75-3.46-1.75z" />
            </svg>
            Google
          </button>
          <button
            type="button"
            className="py-2.5 px-4 bg-slate-700/50 border border-slate-600 hover:border-slate-500 text-white rounded-lg transition-all flex items-center justify-center gap-2 hover:bg-slate-700/70"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 0C4.477 0 0 4.477 0 10c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.544 2.914 1.186.092-.923.35-1.545.636-1.9-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.024A9.578 9.578 0 0110 4.844c.85.004 1.705.114 2.504.336 1.909-1.293 2.747-1.024 2.747-1.024.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.163 20 14.413 20 10c0-5.523-4.477-10-10-10z" />
            </svg>
            GitHub
          </button>
        </div>

        {/* Register Link */}
        <p className="mt-8 text-center text-slate-400">
          Chưa có tài khoản?{' '}
          <Link
            to="/register"
            className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
          >
            Đăng ký ngay
          </Link>
        </p>

        {/* Demo Info */}
        <div className="mt-6 p-4 bg-slate-700/30 border border-slate-600/50 rounded-lg">
          <p className="text-xs text-slate-400 mb-2 font-medium">
            🎬 Thông tin đăng nhập demo:
          </p>
          <div className="space-y-1 text-xs text-slate-300">
            <p>
              <span className="text-slate-400">Email:</span> john@example.com
            </p>
            <p>
              <span className="text-slate-400">Mật khẩu:</span> password123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
