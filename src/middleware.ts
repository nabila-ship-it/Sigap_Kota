import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  CITIZEN_COOKIE_NAME,
  AdminUser,
  CitizenUser,
  decodeSession,
} from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const session = await decodeSession<AdminUser>(token);

    if (!session) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (pathname.startsWith("/buat-laporan")) {
    const citizenToken = request.cookies.get(CITIZEN_COOKIE_NAME)?.value;
    const adminToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const citizen = await decodeSession<CitizenUser>(citizenToken);
    const admin = await decodeSession<AdminUser>(adminToken);

    if (!citizen && !admin) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/buat-laporan/:path*"],
};
