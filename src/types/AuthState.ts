export interface AuthState {
  email: string | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
export interface LoginResponse {
  message: string;
  result: {
    email: string;
    token: string;
  };
}
