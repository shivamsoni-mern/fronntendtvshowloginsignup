import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { AuthState, LoginRes, User } from "@/types/authType";

const token = Cookies?.get?.("token");
const user = Cookies?.get?.("user") ?? null 
const updatedUser = user ? JSON.parse(user as string) : null

const initialState: AuthState = {
  token: token ? token : null,
  refresh_token: "",
  user: updatedUser ,
  isAuthenticated: !!token,
  isLoading: false,
  error: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<LoginRes>) => {
      Cookies.set("token", action.payload.access_token);
      Cookies.set("user", JSON.stringify(action.payload.user));
      state.token = action.payload.access_token;
      state.user = action.payload.user;
      state.refresh_token = action.payload.refresh_token;
      state.isAuthenticated = true;
      state.error = null;
    },
    setUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
    },
    setSignupSuccess: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.error = null;
    },
    logout: (state) => {
      Cookies.remove("token");
      Cookies.remove("refresh_token");
      Cookies.remove("user");
      state.token = null;
      state.refresh_token = "";
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    refreshToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const {
  login,
  setUser,
  setSignupSuccess,
  logout,
  refreshToken,
  setLoading,
  setError,
} = authSlice.actions;

export default authSlice.reducer;
