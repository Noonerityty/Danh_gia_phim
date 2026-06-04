export interface Review {
  id: string;
  imdbId: string;
  userId: string;
  username: string;
  content: string;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReviewRequest {
  imdbId: string;
  content: string;
  rating: number;
}
