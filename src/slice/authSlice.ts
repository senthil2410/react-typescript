import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { loginService, updateUserService } from "@services/loginService";
import { getErrorMessage } from "@utils/errorHandler";

import {
  AuthState,
  LoginResponse,
  UpdateUserRequest,
  UpdateUserResponse,
} from "types/AuthState";

const userData = JSON.parse(localStorage.getItem("user") || "{}");

const initialState: AuthState = {
  user: userData
    ? {
        id: userData.id,
        email: userData.email,
        name: userData.name,
        role: userData.role,
      }
    : null,
  token: userData?.token || null,
  isAuthenticated: !!userData?.token,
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
        id: response.result.id,
        email: response.result.email,
        token: response?.result.token,
        role: response?.result.role,
        name: response?.result.name,
      };
    } catch (error: unknown) {
      const message = getErrorMessage(error);
      console.log("Error :", message);
      return rejectWithValue(message);
    }
  }
);

export const updateUser = createAsyncThunk(
  "user/updateUser",
  async (
    { id, name, role, password }: UpdateUserRequest,
    { rejectWithValue }
  ) => {
    try {
      const response: UpdateUserResponse = await updateUserService({
        id,
        name,
        role,
        password,
      });
      return {
        name: response.user.name,
        role: response.user.role,
      };
    } catch (error: unknown) {
      const message = getErrorMessage(error);
      console.log("Error :", message);
      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("user");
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
        (
          state,
          action: PayloadAction<{
            id: string;
            email: string;
            token: string;
            role: string;
            name: string;
          }>
        ) => {
          state.loading = false;
          state.user = {
            id: action.payload.id,
            email: action.payload.email,
            name: action.payload.name,
            role: action.payload.role,
          };
          state.token = action.payload.token;
          state.isAuthenticated = true;

          localStorage.setItem("user", JSON.stringify(action.payload));
        }
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        updateUser.fulfilled,
        (state, action: PayloadAction<{ name: string; role: string }>) => {
          state.loading = false;
          if (state.user) {
            state.user.name = action.payload.name;
            state.user.role = action.payload.role;
          }

          const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
          const updatedUser = {
            ...storedUser,
            name: action.payload.name,
            role: action.payload.role,
          };
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }
      )
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
