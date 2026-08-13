export interface User {
  id: string;
  name: string;
  email: string;
  bio?: string;
  skills?: string[];
  githubUsername?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface UpdateProfileRequest {
  name?: string;
  bio?: string;
  skills?: string[];
  githubUsername?: string;
}

export interface ProfileResponse {
  message: string;
  user: User;
}

export interface ApiError {
  message: string;
  error?: string;
}
