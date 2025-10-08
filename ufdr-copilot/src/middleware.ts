import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyToken } from "./utils/auth";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("ufdr_token")?.value || req.headers.get("authorization")?.split("Bearer ")[1];
  const path = req.nextUrl.pathname;

  // Allow login page or static assets
  if (path.startsWith("/login") || path.startsWith("/_next") || path.startsWith("/health") || path.startsWith("/favicon.ico")) {
    return NextResponse.next();
  }

  // Check token
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }
  const payload = await verifyToken(token);
  if (!payload) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};