import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (request.nextUrl.pathname.startsWith("/admin")) {
    response.headers.set("x-admin-route", "1");
  }
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
