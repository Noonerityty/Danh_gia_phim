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
  ReviewResponse,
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
  RatingResponse,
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
