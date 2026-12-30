import { NextRequest, NextResponse } from "next/server";
import { RowDataPacket } from "mysql2";
import { ADMIN_COOKIE_NAME, AdminUser, decodeSession } from "@/lib/auth";
import { getDb, hashPassword } from "@/lib/db";

interface AdminRow extends RowDataPacket {
  id: number;
  identifier: string;
  name: string;
  nip: string | null;
  created_at: string;
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await decodeSession<AdminUser>(token))) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const db = await getDb();
    const [rows] = await db.query<AdminRow[]>(
      "SELECT id, identifier, name, nip, created_at FROM users WHERE role = 'ADMIN' ORDER BY id DESC"
    );
    return NextResponse.json({ success: true, admins: rows });
  } catch {
    return NextResponse.json({ success: false, message: "Database error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!(await decodeSession<AdminUser>(token))) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const username = String(body.username || "").trim();
    const name = String(body.name || "").trim();
    const nip = String(body.nip || "").trim();
    const password = String(body.password || "");

    if (!username || !name || password.length < 4) {
      return NextResponse.json(
        {
          success: false,
          message: "Username, nama lengkap, dan password (min 4 karakter) wajib diisi.",
        },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [existing] = await db.query<RowDataPacket[]>(
      "SELECT id FROM users WHERE identifier = ? LIMIT 1",
      [username]
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, message: "Username admin sudah digunakan." },
        { status: 409 }
      );
    }

    await db.query(
      "INSERT INTO users (identifier, name, password_hash, role, nip) VALUES (?, ?, ?, 'ADMIN', ?)",
      [username, name, hashPassword(password), nip || null]
    );

    return NextResponse.json({ success: true, message: "Admin baru berhasil ditambahkan." });
  } catch {
    return NextResponse.json({ success: false, message: "Gagal menambahkan admin." }, { status: 500 });
  }
}
