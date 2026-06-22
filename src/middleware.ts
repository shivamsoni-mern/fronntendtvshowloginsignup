import { NextRequest, NextResponse } from "next/server";
import {
  isProtectedRoute,
  redirectToLogin,
  checkTokenExpired,
} from "./utils/middleware-services";
import { PUBLIC_PATH } from "./utils/constant";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get("token")?.value;
  const isProtected = isProtectedRoute(pathname);

  // If accessing protected route
  if (isProtected) {
    if (!token) {
      return redirectToLogin(request);
    }

    if (checkTokenExpired(token)) {
      return redirectToLogin(request);
    }

    return NextResponse.next();
  }

  // If already logged in and trying to access login/signup
  if (token && (pathname === PUBLIC_PATH.LOGIN || pathname === PUBLIC_PATH.SIGNUP || pathname === "/")) {
    return NextResponse.redirect(new URL(PUBLIC_PATH.HOME, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
