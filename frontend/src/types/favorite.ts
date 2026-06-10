export interface FavoriteItem {
  id: string;
  movieId: string;
  movieTitle: string;
  posterUrl: string;
  addedAt: string;
}

export interface AddToFavoriteRequest {
  movieId: string;
}

export interface IsFavoriteResponse {
  favorite: boolean;
}
