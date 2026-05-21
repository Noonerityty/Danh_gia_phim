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
