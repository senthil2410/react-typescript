import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { loginService } from "@services/loginService";
import { AuthState, LoginResponse } from "types/AuthState";

const initialState: AuthState = {
  email: localStorage.getItem("email") || null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response: LoginResponse = await loginService({ email, password });
      return {
        email: response.result.email,
        token: response?.result.token,
      };
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Login failed");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.email = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("email");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<{ email: string; token: string }>) => {
          state.loading = false;
          state.email = action.payload.email;
          state.token = action.payload.token;
          state.isAuthenticated = true;

          localStorage.setItem("token", action.payload.token);
          localStorage.setItem("email", action.payload.email);
        }
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
