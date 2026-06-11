// Re-export all types from submodules
export type {
  OmdbMovie,
  OmdbRating,
  OmdbSearchResponse,
  OmdbSearchItem,
  OmdbRecommendation,
  Movie,
  Genre,
  MovieFilters,
} from './movie';

export type {
  Review,
  CreateReviewRequest,
} from './review';

export type {
  User,
  UserProfile,
  Preferences,
  Profile,
  UserProfileResponse,
  UpdateProfileRequest,
} from './user';

export type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
} from './auth';

export type {
  Rating,
  RatingStats,
} from './rating';

export type {
  WatchlistItem,
  AddToWatchlistRequest,
  IsInWatchlistResponse,
} from './watchlist';

export type {
  FavoriteItem,
  AddToFavoriteRequest,
  IsFavoriteResponse,
} from './favorite';

export type {
  AdminUser,
  AdminReview,
  UpdateRoleRequest,
  AdminStats,
} from './admin';

export type {
  AdminUser,
  AdminReview,
  UpdateRoleRequest,
  AdminStats,
} from './admin';
