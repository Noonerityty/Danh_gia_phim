# Movie Review & Rating System - Frontend

## Tổng quan
Ứng dụng đánh giá và review phim được xây dựng với React + TypeScript + Vite, sử dụng Tailwind CSS cho styling.

## Cấu trúc dự án
```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/           # Màn hình đăng nhập/đăng ký
│   │   ├── movie/          # Giao diện phim (danh sách, chi tiết)
│   │   ├── rating/         # Giao diện đánh giá phim
│   │   ├── review/         # Giao diện review phim
│   │   ├── user/           # Trang cá nhân người dùng
│   │   ├── layout/         # Layout chung (Header, Sidebar)
│   │   ├── common/         # Components dùng chung
│   │   └── ui/             # UI Components (button, input, etc.)
│   ├── contexts/           # React Contexts (AuthContext)
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Utilities (constants, utils)
│   ├── services/           # API services (movieService, reviewService, etc.)
│   ├── types/              # TypeScript type definitions
│   ├── styles/             # Global styles
│   ├── assets/
│   │   ├── icons/          # Icon assets
│   │   └── images/         # Image assets
│   ├── App.tsx             # Root component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.ts
```

## Cài đặt

### Yêu cầu
- Node.js 18+
- npm hoặc yarn

### Các bước cài đặt
```bash
# Di chuyển vào thư mục frontend
cd frontend

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build

# Preview production build
npm run preview

# Chạy linter
npm run lint
```

## Công nghệ sử dụng
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Router** - Routing

## Tính năng chính
- ✅ Xác thực người dùng (đăng nhập/đăng ký)
- ✅ Duyệt và tìm kiếm phim
- ✅ Xem chi tiết phim
- ✅ Đánh giá phim (rating)
- ✅ Viết review phim
- ✅ Quản lý tài khoản người dùng
- ✅ Xem lịch sử rating/review của bạn
