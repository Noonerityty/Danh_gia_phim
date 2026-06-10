// Admin Types

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'USER' | 'ADMIN';
  isActive: boolean;
  createdAt: string;
  reviewCount?: number;
}

export interface AdminReview {
  id: string;
  userId: string;
  username: string;
  imdbId: string;
  movieTitle: string;
  rating: number;
  content: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateRoleRequest {
  role: 'USER' | 'ADMIN';
}

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  totalReviews: number;
  activeReviews: number;
  deletedReviews: number;
}
