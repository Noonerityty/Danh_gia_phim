export interface Rating {
  id: string;
  movieId: string;
  userId: string;
  score: number;
  createdAt: string;
}

export interface RatingStats {
  averageRating: number;
  totalRatings: number;
  distribution: {
    [key: number]: number; // 1-5 stars mapping to count
  };
}
