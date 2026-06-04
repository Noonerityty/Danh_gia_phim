export interface WatchlistItem {
  id: string;
  imdbId: string;  // OMDB movie ID
  movieTitle: string;
  posterUrl: string;
  addedAt: string;
}

export interface AddToWatchlistRequest {
  imdbId: string;  // OMDB movie ID
}

export interface IsInWatchlistResponse {
  inWatchlist: boolean;
}
