import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// private pages - only logged in users can visit
export function proxy(request) {
  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/add-car", "/my-bookings", "/my-added-cars", "/profile"],
};
