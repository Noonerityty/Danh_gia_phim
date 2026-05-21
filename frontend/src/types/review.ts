export interface Review {
  id: string;
  movieId: string;
  userId: string;
  user?: User;
  title: string;
  content: string;
  rating: number;
  likes: number;
  dislikes: number;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  avatar?: string;
}

export interface CreateReviewRequest {
  movieId: string;
  title: string;
  content: string;
  rating: number;
}
