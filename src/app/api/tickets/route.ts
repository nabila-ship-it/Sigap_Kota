import { NextRequest, NextResponse } from "next/server";
import { RowDataPacket } from "mysql2";
import {
  ADMIN_COOKIE_NAME,
  CITIZEN_COOKIE_NAME,
  AdminUser,
  CitizenUser,
  decodeSession,
} from "@/lib/auth";
import { getDb } from "@/lib/db";

interface TicketRow extends RowDataPacket {
  id: string;
  title: string;
  category: string;
  category_code: string;
  opd: string;
  status: "Baru" | "Terverifikasi" | "Diproses" | "Selesai";
  urgency: string;
  location: string;
  kecamatan: string;
  coords: string;
  reporter: string;
  reporter_nik: string;
  sla_remaining: string;
  supporters: number;
  description: string;
  image_before: string;
  image_after: string | null;
  rating: number | null;
  created_at: Date;
}

export async function GET() {
  try {
    const db = await getDb();
    const [rows] = await db.query<TicketRow[]>(
      "SELECT * FROM tickets ORDER BY created_at DESC"
    );
    const tickets = rows.map((r) => ({
      id: r.id,
      title: r.title,
      category: r.category,
      categoryCode: r.category_code,
      opd: r.opd,
      status: r.status,
      urgency: r.urgency,
      location: r.location,
      kecamatan: r.kecamatan,
      coords: r.coords,
      mapPos: { top: "50%", left: "50%" },
      reporter: r.reporter,
      reporterNik: r.reporter_nik,
      createdAt: new Date(r.created_at).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      slaRemaining: r.sla_remaining,
      supporters: r.supporters,
      description: r.description,
      imageBefore: r.image_before,
      imageAfter: r.image_after || undefined,
      rating: r.rating || undefined,
    }));
    return NextResponse.json({ success: true, tickets });
  } catch (err) {
    console.error("GET /api/tickets error:", err);
    return NextResponse.json(
      { success: false, message: "Gagal mengambil data tiket dari MySQL." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const citizen = await decodeSession<CitizenUser>(
    request.cookies.get(CITIZEN_COOKIE_NAME)?.value
  );
  const admin = await decodeSession<AdminUser>(
    request.cookies.get(ADMIN_COOKIE_NAME)?.value
  );

  if (!citizen && !admin) {
    return NextResponse.json(
      { success: false, message: "Silakan login terlebih dahulu." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const category = String(body.category || "Jalan Rusak");
    const opd = String(body.opd || "Dinas PUPR");
    const location = String(body.location || "Kota Bandar Lampung");
    const coords = String(body.coords || "-5.3789, 105.2512");

    if (!title || !description) {
      return NextResponse.json(
        { success: false, message: "Judul dan deskripsi laporan wajib diisi." },
        { status: 400 }
      );
    }

    const id = `TKT-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    const reporter = citizen?.name || admin?.name || "Warga";
    const reporterNik = citizen?.nik || admin?.nip || "1871010000000001";
    const defaultImg =
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACTWmWlQrvxe4S8FBZPdc9hTqgUvdg8EmRfxzFVIKBnY3VvzFfGEaz77Z-n3zY-0GxfNKr8EJz1__klQq7EZV6nu1SYl6o_kz4ECbpdbi73DAJ6gt8W888-4Twie-5g4hZfGbBtOdERz6TqL48k3gU02YuKuzI0evbWxJN2liXGZHb2HrsZ7CKkPmrA_LhT4Q8ZWTrNnWQ5PheuyXApGHy9y-cwj3Of7Xi5Pk4bKc9";

    const db = await getDb();
    await db.query(
      `INSERT INTO tickets (id, title, category, category_code, opd, status, urgency, location, kecamatan, coords, reporter, reporter_nik, sla_remaining, supporters, description, image_before)
       VALUES (?, ?, ?, 'INFRA-JLN-01', ?, 'Baru', 'Tinggi', ?, 'Kedaton', ?, ?, ?, '24 Jam Tersisa', 1, ?, ?)`,
      [id, title, category, opd, location, coords, reporter, reporterNik, description, defaultImg]
    );

    return NextResponse.json({ success: true, id });
  } catch (err) {
    console.error("POST /api/tickets error:", err);
    return NextResponse.json(
      { success: false, message: "Gagal menyimpan laporan ke MySQL." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const admin = await decodeSession<AdminUser>(
    request.cookies.get(ADMIN_COOKIE_NAME)?.value
  );
  if (!admin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = String(body.id || "");
    const status = String(body.status || "");
    if (!id || !["Baru", "Terverifikasi", "Diproses", "Selesai"].includes(status)) {
      return NextResponse.json({ success: false, message: "Data tidak valid." }, { status: 400 });
    }

    const db = await getDb();
    await db.query("UPDATE tickets SET status = ? WHERE id = ?", [status, id]);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, message: "Gagal update status." }, { status: 500 });
  }
}
