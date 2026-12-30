import { NextRequest, NextResponse } from "next/server";
import { RowDataPacket } from "mysql2";
import {
  ADMIN_COOKIE_NAME,
  CITIZEN_COOKIE_NAME,
  encodeSession,
} from "@/lib/auth";
import { getDb, verifyPassword } from "@/lib/db";

interface UserRow extends RowDataPacket {
  id: number;
  identifier: string;
  name: string;
  password_hash: string;
  role: "ADMIN" | "WARGA";
  nip: string | null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const identifier = String(body.identifier || "").trim();
    const password = String(body.password || "");
    const loginType = String(body.loginType || "warga");

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, message: "Username/NIK dan kata sandi wajib diisi." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const expectedRole = loginType === "admin" ? "ADMIN" : "WARGA";
    const [rows] = await db.query<UserRow[]>(
      "SELECT id, identifier, name, password_hash, role, nip FROM users WHERE identifier = ? AND role = ? LIMIT 1",
      [identifier, expectedRole]
    );

    if (rows.length === 0 || !verifyPassword(password, rows[0].password_hash)) {
      return NextResponse.json(
        {
          success: false,
          message:
            loginType === "admin"
              ? "Username atau kata sandi admin salah."
              : "NIK atau kata sandi warga tidak sesuai. Silakan daftar terlebih dahulu jika belum memiliki akun.",
        },
        { status: 401 }
      );
    }

    const userRow = rows[0];

    if (userRow.role === "ADMIN") {
      const adminUser = {
        id: String(userRow.id),
        email: userRow.identifier,
        name: userRow.name,
        nip: userRow.nip || "-",
        role: "SUPER_ADMIN" as const,
        roleLabel: "Admin Command Center",
        unit: "Pemda Bandar Lampung",
      };
      const token = await encodeSession(adminUser);
      const response = NextResponse.json({
        success: true,
        userType: "admin",
        user: adminUser,
      });
      response.cookies.set(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 8,
      });
      return response;
    }

    const citizenUser = {
      id: String(userRow.id),
      email: userRow.identifier,
      name: userRow.name,
      nik: userRow.identifier,
      role: "WARGA" as const,
      roleLabel: "Warga Terverifikasi NIK",
    };
    const token = await encodeSession(citizenUser);
    const response = NextResponse.json({
      success: true,
      userType: "warga",
      user: citizenUser,
    });
    response.cookies.set(CITIZEN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return response;
  } catch (err: unknown) {
    console.error("Login error:", err);
    const detail = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      {
        success: false,
        message: `Gagal terhubung ke MySQL (${detail}).`,
      },
      { status: 500 }
    );
  }
}
