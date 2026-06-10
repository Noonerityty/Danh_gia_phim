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

export interface Preferences {
  language: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
}

export interface Profile {
  fullName?: string;
  bio?: string;
  avatarUrl?: string;
  favoriteGenres?: string[];
  preferences?: Preferences;
  updatedAt?: string;
}

export interface UserProfileResponse {
  id: string;
  username: string;
  email: string;
  role: string;
  profile: Profile;
}

export interface UpdateProfileRequest {
  fullName?: string;
  bio?: string;
  avatarUrl?: string;
  favoriteGenres?: string[];
  preferences?: {
    language?: string;
    emailNotifications?: boolean;
    pushNotifications?: boolean;
  };
}
