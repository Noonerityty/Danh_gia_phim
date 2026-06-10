export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const ROUTES = {
  HOME: '/home',
  LOGIN: '/login',
  REGISTER: '/register',
  MOVIE_DETAIL: '/movie/:id',
  SEARCH: '/search',
  MY_REVIEWS: '/my-reviews',
  WATCHLIST: '/watchlist',
  FAVORITES: '/favorites',
  PROFILE: '/profile',
  ADMIN_DASHBOARD: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_REVIEWS: '/admin/reviews',
} as const;

export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export const RATING_LABELS = {
  1: 'Tệ',
  2: 'Không tốt',
  3: 'Bình thường',
  4: 'Tốt',
  5: 'Tuyệt vời',
} as const;

export const MOVIES_PER_PAGE = 12;
export const REVIEWS_PER_PAGE = 10;
