export interface AuthState {
  email: string | null;
  token: string | null;
  id: string | null;
  role: string | null;
  name: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
export interface LoginResponse {
  message: string;
  result: {
    email: string;
    token: string;
    role: string;
    name: string;
    id: string;
  };
}

export interface UpdateUserRequest {
  id?: string | null;
  name?: string | null;
  role?: string | null;
  password?: string;
}

export interface UpdateUserResponse {
  user: {
    name: string;
    role: string;
  };
}
