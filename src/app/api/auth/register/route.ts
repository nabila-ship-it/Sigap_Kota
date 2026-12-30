import { NextRequest, NextResponse } from "next/server";
import { RowDataPacket } from "mysql2";
import { getDb, hashPassword } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const nik = String(body.nik || "").trim();
    const name = String(body.name || "").trim();
    const password = String(body.password || "");

    if (!/^\d{16}$/.test(nik)) {
      return NextResponse.json(
        { success: false, message: "NIK harus terdiri dari 16 digit angka." },
        { status: 400 }
      );
    }

    if (!name || password.length < 4) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama lengkap wajib diisi dan kata sandi minimal 4 karakter.",
        },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [existing] = await db.query<RowDataPacket[]>(
      "SELECT id FROM users WHERE identifier = ? LIMIT 1",
      [nik]
    );

    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, message: "NIK sudah terdaftar. Silakan langsung login." },
        { status: 409 }
      );
    }

    await db.query(
      "INSERT INTO users (identifier, name, password_hash, role) VALUES (?, ?, ?, 'WARGA')",
      [nik, name, hashPassword(password)]
    );

    return NextResponse.json({
      success: true,
      message: "Pendaftaran berhasil! Silakan login menggunakan NIK dan kata sandi Anda.",
    });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mendaftar ke database MySQL. Pastikan MySQL (XAMPP) aktif.",
      },
      { status: 500 }
    );
  }
}
