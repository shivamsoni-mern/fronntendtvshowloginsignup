import { PUBLIC_PATH } from "./constant";
import { NextRequest, NextResponse } from "next/server";

export const clearAuthCookies = (response: NextResponse) => {
  response.cookies.delete("token");
  response.cookies.delete("user");
};

export function isProtectedRoute(path: string): boolean {
  return path.startsWith("/home") || path.startsWith("/show");
}

export function decodeJWT(token: string) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(jsonPayload);
}

export const redirectToLogin = (request: NextRequest) => {
  const redirectResponse = NextResponse.redirect(
    new URL(PUBLIC_PATH.LOGIN, request.url)
  );
  clearAuthCookies(redirectResponse);
  return redirectResponse;
};

export const checkTokenExpired = (token: string) => {
  const decodedToken = decodeJWT(token);
  const expirationTime = decodedToken.exp * 1000;
  const currentTime = Date.now();
  return expirationTime < currentTime;
};

export const setUserCookie = (response: NextResponse, userData: string) => {
  response.cookies.set({
    name: "user",
    value: userData,
  });
  return response;
};