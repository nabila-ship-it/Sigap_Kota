import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  CITIZEN_COOKIE_NAME,
  AdminUser,
  CitizenUser,
  decodeSession,
} from "@/lib/auth";

export async function GET(request: NextRequest) {
  const adminToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const citizenToken = request.cookies.get(CITIZEN_COOKIE_NAME)?.value;

  const admin = await decodeSession<AdminUser>(adminToken);
  if (admin) {
    return NextResponse.json({ authenticated: true, userType: "admin", user: admin });
  }

  const citizen = await decodeSession<CitizenUser>(citizenToken);
  if (citizen) {
    return NextResponse.json({ authenticated: true, userType: "warga", user: citizen });
  }

  return NextResponse.json({ authenticated: false, userType: null, user: null });
}
