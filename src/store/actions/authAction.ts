"use client";
import { AppDispatch } from "../store";
import * as API from "../serverApiAction/clientApis";
import * as authReducer from "../reducers/authReducer";
import { forSuccess, forError } from "@/utils/CommonService";
import Cookies from "js-cookie";
import { LoginFormData, SignupFormData } from "@/types/authType";

export const refreshToken = async (dispatch: AppDispatch) => {
  const res: any = await API.get("/auth/refresh");

  if (res?.accessToken) {
    Cookies.set("token", res.accessToken);
    dispatch(authReducer.refreshToken(res.accessToken));
    return res.data;
  } else {
    dispatch(authReducer.logout());
  }
  return null;
};

export const loginAction =
  (formData: LoginFormData) => async (dispatch: AppDispatch) => {
    try {
      dispatch(authReducer.setLoading(true));
      const res = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      if (res?.success && res?.data?.token) {
        dispatch(
          authReducer.login({
            user: res.data.user,
            access_token: res.data.token,
            refresh_token: "",
          })
        );
        forSuccess("Login successfully.");
      } else {
        const msg = res?.message || "Login failed";
        dispatch(authReducer.setError(msg));
        forError(msg);
      }

      return res;
    } catch (err: any) {
      const msg = err?.message || "An error occurred during login";
      dispatch(authReducer.setError(msg));
      forError(msg);
      return { success: false, message: msg };
    } finally {
      dispatch(authReducer.setLoading(false));
    }
  };

export const signupAction =
  (formData: SignupFormData) => async (dispatch: AppDispatch) => {
    try {
      dispatch(authReducer.setLoading(true));
      const res = await API.post("/auth/signup", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (res?.success && res?.data?.user) {
        dispatch(authReducer.setSignupSuccess(res.data.user));
        forSuccess("Account created successfully!");
      } else {
        const msg = res?.message || "Signup failed";
        dispatch(authReducer.setError(msg));
        forError(msg);
      }

      return res;
    } catch (err: any) {
      const msg = err?.message || "An error occurred during signup";
      dispatch(authReducer.setError(msg));
      forError(msg);
      return { success: false, message: msg };
    } finally {
      dispatch(authReducer.setLoading(false));
    }
  };

export const logoutAction = () => async (dispatch: AppDispatch) => {
  
  dispatch(authReducer.logout());
};
