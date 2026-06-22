"use server";
import { InternalAxiosRequestConfig } from "axios";
import { cookies } from "next/headers";

const authInterceptor = async (config: InternalAxiosRequestConfig) => {
  const nextCookies = await cookies();
  const token = nextCookies.get("token")?.value;

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
};

export default authInterceptor;
