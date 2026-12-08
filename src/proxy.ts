import { NextRequest, NextResponse } from "next/server";
import { authKey, refreshTokenKey } from "./constants/auth/storageKey";

/**
 * Only checks that a session exists. What the user may see is decided in the admin layout from
 * `GET /permissions/me`, and an expired access token is renewed with the refresh token on the
 * first 401, so either cookie is enough here.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession =
    !!request.cookies.get(authKey)?.value ||
    !!request.cookies.get(refreshTokenKey)?.value;

  if (pathname.startsWith("/admin") && !hasSession) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("redirect", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  // Signed-in users skip the login and signup pages.
  if (pathname.startsWith("/auth") && hasSession) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/auth/:path*"],
};
