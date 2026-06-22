export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface SignupResponse {
  success: boolean;
  user: User;
}

export interface AuthError {
  success: boolean;
  message: string;
  statusCode: number;
}

export interface TVShow {
  id: number;
  name: string;
  language: string;
  image?: {
    medium: string;
    original: string;
  };
  summary?: string;
  rating?: {
    average: number;
  };
  network?: {
    name: string;
  };
}

export interface Episode {
  id: number;
  name: string;
  number: number;
  season: number;
  summary?: string;
}

export interface SearchResult {
  score: number;
  show: TVShow;
}
