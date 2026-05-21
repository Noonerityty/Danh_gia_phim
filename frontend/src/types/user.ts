export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  createdAt: string;
}

export interface UserProfile extends User {
  reviewCount: number;
  likeCount: number;
}
