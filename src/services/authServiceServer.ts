"use server";
import axios from "axios";
import { AuthResponse, SignupResponse, AuthError } from "@/lib/types";
import serverErrorHandler from "@/utils/axios/serverErrorHandler";
import successHandler from "@/utils/axios/successHandler";
import { cookies } from "next/headers";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const loginUserServer = async (
  email: string,
  password: string
): Promise<AuthResponse | AuthError> => {
  try {
    const response = await apiClient.post("/auth/login", {
      email,
      password,
    });

    const result = successHandler(response);
    if (result.success && result.data.token) {
      const nextCookies = await cookies();
      nextCookies.set("token", result.data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      nextCookies.set("user", JSON.stringify(result.data.user), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 7,
      });
    }

    return result.data;
  } catch (error: any) {
    const errorResponse = serverErrorHandler(error);
    return <any> errorResponse;
  }
};

export const signupUserServer = async (
  name: string,
  email: string,
  password: string
): Promise<SignupResponse | AuthError> => {
  try {
    const response = await apiClient.post("/auth/signup", {
      name,
      email,
      password,
    });

    const result = successHandler(response);

    return result.data;
  } catch (error: any) {
    const errorResponse = serverErrorHandler(error);
    return <any> errorResponse;
  }
};

export const logoutUserServer = async () => {
  try {
    const nextCookies = await cookies();
    nextCookies.delete("token");
    nextCookies.delete("user");
    return { success: true };
  } catch (error: any) {
    const errorResponse = serverErrorHandler(error);
    return errorResponse;
  }
};