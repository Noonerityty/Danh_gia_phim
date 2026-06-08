import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/contexts/AuthContext';
import { Mail, Lock, AlertCircle, Loader2, User } from 'lucide-react';

const signupSchema = z
  .object({
    username: z
      .string()
      .min(3, 'Tên đăng nhập phải có ít nhất 3 ký tự')
      .max(32, 'Tên đăng nhập không quá 32 ký tự')
      .regex(/^[a-zA-Z0-9_-]+$/, 'Tên đăng nhập chỉ chứa chữ, số, dấu gạch ngang và gạch dưới'),
    email: z.string().email('Email không hợp lệ'),
    password: z
      .string()
      .min(8, 'Mật khẩu phải có ít nhất 8 ký tự')
      .regex(/[A-Z]/, 'Mật khẩu phải chứa ít nhất một chữ hoa')
      .regex(/[0-9]/, 'Mật khẩu phải chứa ít nhất một chữ số'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu không khớp',
    path: ['confirmPassword'],
  });

type SignupFormData = z.infer<typeof signupSchema>;

export function SignUpPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      await registerUser(data.username, data.email, data.password);
      setSuccessMessage('Đăng ký thành công! Chuyển hướng...');
      setTimeout(() => navigate('/'), 2000);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        'Đăng ký thất bại. Vui lòng thử lại.';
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

      <div className="w-full max-w-md relative z-10 py-12">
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
                letterSpacing: '-2px',
              }}
            >
              IMDb
            </h2>
          </div>
          <h1 className="text-2xl font-bold text-white">Đăng Ký Tài Khoản</h1>
          <p className="mt-2 text-slate-400">
            Tạo tài khoản để bắt đầu đánh giá phim
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex gap-3 animate-pulse">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg flex gap-3">
            <div className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5">✓</div>
            <p className="text-green-300 text-sm">{successMessage}</p>
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Username Field */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Tên Đăng Nhập
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                {...register('username')}
                type="text"
                placeholder="Chọn tên đăng nhập (3-32 ký tự)"
                autoComplete="off"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 transition-all focus:outline-none ${
                  errors.username
                    ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                    : 'border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                }`}
              />
            </div>
            {errors.username && (
              <p className="mt-1.5 text-sm text-red-400">{errors.username.message}</p>
            )}
          </div>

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
                autoComplete="off"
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
                placeholder="Ít nhất 8 ký tự, 1 chữ hoa, 1 số"
                autoComplete="new-password"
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

          {/* Confirm Password Field */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Xác Nhận Mật Khẩu
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
              <input
                {...register('confirmPassword')}
                type="password"
                placeholder="Nhập lại mật khẩu"
                autoComplete="new-password"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-700/50 border rounded-lg text-white placeholder-slate-400 transition-all focus:outline-none ${
                  errors.confirmPassword
                    ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                    : 'border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                }`}
              />
            </div>
            {errors.confirmPassword && (
              <p className="mt-1.5 text-sm text-red-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Password Requirements Info */}
          <div className="p-3 bg-slate-700/30 border border-slate-600/50 rounded-lg">
            <p className="text-xs text-slate-400 font-medium mb-2">
              ✓ Yêu cầu mật khẩu:
            </p>
            <ul className="text-xs text-slate-300 space-y-1">
              <li>• Ít nhất 8 ký tự</li>
              <li>• Ít nhất 1 chữ hoa (A-Z)</li>
              <li>• Ít nhất 1 chữ số (0-9)</li>
            </ul>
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
              'Đăng Ký'
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-8 text-center text-slate-400">
          Đã có tài khoản?{' '}
          <Link
            to="/login"
            className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
          >
            Đăng nhập ngay
          </Link>
        </p>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-slate-700/30 border border-slate-600/50 rounded-lg">
          <p className="text-xs text-slate-400 font-medium mb-2">
            💡 Thông tin hữu ích:
          </p>
          <div className="space-y-1 text-xs text-slate-300">
            <p>
              • Tên đăng nhập chỉ chứa chữ, số, dấu gạch ngang và gạch dưới
            </p>
            <p>• Email sẽ được dùng để đăng nhập hoặc khôi phục mật khẩu</p>
          </div>
        </div>
      </div>
    </div>
  );
}
