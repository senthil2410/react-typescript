export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface AuthUser extends User {
  token: string;
}
export interface LoginResponse {
  message: string;
  result: AuthUser;
}

export interface FetchUsersResponse {
  users: User[];
}

export interface UpdateUserResponse {
  user: Pick<User, "name" | "role">;
}

export interface UpdateUserRequest {
  id?: string;
  name?: string;
  role?: string;
  password?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
}
