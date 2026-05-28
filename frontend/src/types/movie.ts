// OMDB Response Types
export interface OmdbMovie {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: OmdbRating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  Response: string;
  Error?: string;
}

export interface OmdbRating {
  Source: string;
  Value: string;
}

export interface OmdbSearchResponse {
  Search: OmdbSearchItem[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export interface OmdbSearchItem {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OmdbRecommendation {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

// Local App Types
export interface Movie {
  id: string;
  title: string;
  description: string;
  releaseDate: string;
  posterUrl: string;
  genres: Genre[];
  averageRating: number;
  totalReviews: number;
  runtime?: number;
  director?: string;
}

export interface Genre {
  id: string;
  name: string;
}

export interface MovieFilters {
  page?: number;
  limit?: number;
  genre?: string;
  year?: number;
  sort?: 'rating' | 'newest' | 'popular';
}
