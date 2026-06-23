export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthState {
  token: string | null;
  refresh_token: string;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginRes {
  access_token: string;
  user: User;
  refresh_token: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignupFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthApiResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface SignupApiResponse {
  success: boolean;
  user: User;
}

export interface AuthApiError {
  success: boolean;
  message: string;
  status: number;
}
