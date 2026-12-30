"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Edit3,
  MapPin,
  LocateFixed,
  AlertTriangle,
  ThumbsUp,
  Ticket as TicketIcon,
  ArrowLeft,
  CheckCircle2,
  Camera,
} from "lucide-react";
import CitizenNavbar from "@/components/CitizenNavbar";
import CitizenFooter from "@/components/CitizenFooter";

export default function BuatLaporanPage() {
  const router = useRouter();
  const [kategori, setKategori] = useState("jalan");
  const [judul, setJudul] = useState(
    "Jalan Berlubang Dalam Membahayakan Pengendara Motor"
  );
  const [deskripsi, setDeskripsi] = useState(
    "Terdapat lubang sedalam ~15cm dan lebar 1m di lajur kiri setelah perempatan lampu merah. Sudah memakan korban jatuh saat hujan deras."
  );
  const [visibilitas, setVisibilitas] = useState<"publik" | "privat">("publik");
  const [supporters, setSupporters] = useState(28);
  const [supported, setSupported] = useState(false);
  const [lat, setLat] = useState(-5.3789);
  const [lng, setLng] = useState(105.2512);
  const [address, setAddress] = useState(
    "Jl. ZA. Pagar Alam No. 93, Labuhan Ratu, Kec. Kedaton, Kota Bandar Lampung"
  );
  const coords = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  const [gpsStatus, setGpsStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [gpsMessage, setGpsMessage] = useState<string | null>(null);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const opdMap: Record<string, string> = {
    jalan: "Dinas Pekerjaan Umum dan Penataan Ruang (PUPR)",
    pju: "Dinas Perhubungan (Dishub)",
    sampah: "Dinas Lingkungan Hidup (DLH)",
    drainase: "Dinas SDA / Pekerjaan Umum",
    fasos: "Dinas Perumahan & Kawasan Permukiman (Disperkim)",
  };

  const handleGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus("error");
      setGpsMessage("Browser Anda tidak mendukung Geolocation.");
      return;
    }

    setGpsStatus("loading");
    setGpsMessage("Mendeteksi koordinat lokasi terkini...");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const nextLat = position.coords.latitude;
        const nextLng = position.coords.longitude;
        const acc = Math.round(position.coords.accuracy);
        setLat(nextLat);
        setLng(nextLng);
        setGpsStatus("success");
        setGpsMessage(`Lokasi terkini berhasil direkam (Akurasi ±${acc}m)`);
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${nextLat}&lon=${nextLng}`
          );
          const data = await res.json();
          if (data?.display_name) {
            setAddress(data.display_name);
          }
        } catch {
          // Keep existing address if reverse geocoding fails
        }
      },
      (err) => {
        setGpsStatus("error");
        setGpsMessage(
          err.code === 1
            ? "Izin lokasi ditolak. Aktifkan izin lokasi di browser Anda."
            : "Gagal mengambil lokasi GPS. Pastikan GPS perangkat aktif."
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim() || !deskripsi.trim()) return;

    const categoryLabelMap: Record<string, string> = {
      jalan: "Jalan Rusak",
      pju: "PJU Padam",
      sampah: "Sampah & Kebersihan",
      drainase: "Drainase / Banjir",
      fasos: "Jalan Rusak",
    };

    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: judul,
          description: deskripsi,
          category: categoryLabelMap[kategori] || "Jalan Rusak",
          opd: opdMap[kategori],
          location: address,
          coords,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmittedTicket(data.id);
        setTimeout(() => {
          router.push("/laporan-saya");
        }, 1200);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <CitizenNavbar />

      <main className="flex-1 pt-20">
        <section className="w-full bg-surface-container-low px-4 sm:px-6 py-8 border-b border-surface-container">
          <div className="max-w-7xl mx-auto flex flex-col gap-3">
            <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-on-surface-variant">
              <span className="font-bold text-primary uppercase tracking-wider">
                Portal Pelayanan Publik Kota Bandar Lampung
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface font-semibold">
                Standar SLA Verifikasi: &lt; 120 Menit
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-primary">
              Formulir Pengaduan Warga Berbasis Peta
            </h1>
            <p className="text-sm text-on-surface-variant max-w-2xl">
              Laporan Anda akan diverifikasi oleh Admin Pemda dalam maksimal 2
              jam dan didisposisikan ke OPD terkait secara transparan.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container flex flex-col gap-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-primary" />
                <h2 className="font-display text-lg font-bold text-primary">
                  Formulir Rincian Pengaduan
                </h2>
              </div>
              <span className="text-xs text-error font-semibold">* Wajib diisi</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-on-surface">
                Kategori Masalah <span className="text-error">*</span>
              </label>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full h-11 bg-surface-container-low border border-outline-variant/50 rounded-xl px-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="jalan">Infrastruktur Jalan &amp; Jembatan (Dinas PUPR)</option>
                <option value="pju">Penerangan Jalan Umum - PJU (Dinas Perhubungan)</option>
                <option value="sampah">Pengelolaan Sampah &amp; Lingkungan (DLH)</option>
                <option value="drainase">Drainase &amp; Genangan Air (Dinas SDA / PU)</option>
                <option value="fasos">Fasilitas Sosial &amp; Umum (Disperkim)</option>
              </select>
              <p className="text-xs text-on-surface-variant">
                Disposisi otomatis diarahkan ke:{" "}
                <strong className="text-primary">{opdMap[kategori]}</strong>
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between">
                <label className="text-sm font-bold text-on-surface">
                  Judul Laporan <span className="text-error">*</span>
                </label>
                <span className="text-xs text-on-surface-variant">
                  {judul.length} / 100 karakter
                </span>
              </div>
              <input
                type="text"
                maxLength={100}
                required
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="w-full h-11 bg-surface-container-low border border-outline-variant/50 rounded-xl px-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between">
                <label className="text-sm font-bold text-on-surface">
                  Deskripsi Rinci Masalah <span className="text-error">*</span>
                </label>
                <span className="text-xs text-on-surface-variant">
                  {deskripsi.length} / 500 karakter
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={500}
                required
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl p-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-on-surface">
                Lampiran Foto Bukti Lapangan
              </label>
              <div className="p-5 rounded-xl bg-surface-container-low border-2 border-dashed border-outline-variant text-center flex flex-col items-center gap-1.5">
                <Camera className="w-7 h-7 text-primary" />
                <span className="text-xs font-bold text-on-surface">
                  2 Foto Geotagged Terlampir (aspal_rusak_lubang_1.jpg, tampak_jauh.jpg)
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  Mendukung JPG, PNG, WEBP maks 5MB
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-on-surface">
                Tingkat Visibilitas Laporan
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low cursor-pointer">
                  <input
                    type="radio"
                    name="visibilitas"
                    checked={visibilitas === "publik"}
                    onChange={() => setVisibilitas("publik")}
                    className="mt-1"
                  />
                  <div>
                    <div className="text-xs font-bold text-on-surface">
                      Publik (Dapat Didukung)
                    </div>
                    <div className="text-[11px] text-on-surface-variant">
                      Warga sekitar dapat melihat &amp; mendukung laporan.
                    </div>
                  </div>
                </label>
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-container-low cursor-pointer">
                  <input
                    type="radio"
                    name="visibilitas"
                    checked={visibilitas === "privat"}
                    onChange={() => setVisibilitas("privat")}
                    className="mt-1"
                  />
                  <div>
                    <div className="text-xs font-bold text-on-surface">
                      Privat / Sensitif
                    </div>
                    <div className="text-[11px] text-on-surface-variant">
                      Hanya terlihat oleh pelapor &amp; Pemda.
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {submittedTicket && (
              <div className="p-4 rounded-xl bg-green-100 text-[#15803D] text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>
                  Laporan terkirim! Tiket #{submittedTicket} diterbitkan. Mengalihkan ke
                  Laporan Saya...
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-3 border-t border-surface-container">
              <Link
                href="/"
                className="px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary text-sm font-bold flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Batal</span>
              </Link>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-bold text-sm shadow-md flex items-center gap-2 cursor-pointer"
              >
                <TicketIcon className="w-4 h-4" />
                <span>Kirim Laporan &amp; Dapatkan Tiket</span>
              </button>
            </div>
          </form>

          {/* Right Map & Smart Duplication Detection */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-primary">
                  Penetapan Titik Presisi Peta
                </h3>
                <span className="text-[11px] bg-surface-container px-2 py-0.5 rounded font-mono font-bold">
                  Google Maps
                </span>
              </div>

              <div className="relative w-full h-72 rounded-xl overflow-hidden bg-surface-container-high border border-surface-container">
                <iframe
                  title="Peta Lokasi Pengaduan"
                  className="w-full h-full border-0"
                  loading="lazy"
                  src={`https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`}
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <button
                    type="button"
                    onClick={handleGps}
                    disabled={gpsStatus === "loading"}
                    className="pointer-events-auto flex items-center gap-1.5 bg-primary hover:bg-primary-container text-on-primary text-xs font-bold px-3 py-2 rounded-lg shadow-lg cursor-pointer disabled:opacity-70"
                  >
                    <LocateFixed className={`w-3.5 h-3.5 text-secondary-container ${gpsStatus === "loading" ? "animate-spin" : ""}`} />
                    <span>{gpsStatus === "loading" ? "Mendeteksi GPS..." : "Gunakan GPS Saat Ini"}</span>
                  </button>
                  <span className="bg-white/95 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold text-on-surface shadow">
                    {coords}
                  </span>
                </div>
              </div>

              {gpsMessage && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-semibold ${
                    gpsStatus === "success"
                      ? "bg-green-100 text-[#15803D]"
                      : gpsStatus === "error"
                      ? "bg-error-container text-on-error-container"
                      : "bg-surface-container text-primary"
                  }`}
                >
                  {gpsMessage}
                </div>
              )}

              <div className="p-3 rounded-xl bg-surface-container-low text-xs text-on-surface">
                <strong className="text-primary">Koordinat Terpilih:</strong>{" "}
                <span className="font-mono font-bold">{coords}</span> — {address}
              </div>
            </div>

            {/* Anti-Spam / De-duplication Detection */}
            <div className="rounded-2xl bg-surface-container-high p-5 shadow-sm border border-secondary/20 flex flex-col gap-3">
              <div className="flex items-start gap-2 text-secondary">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold">
                    Terdeteksi 1 Laporan Serupa di Dekat Lokasi Ini
                  </h4>
                  <p className="text-xs text-on-surface-variant">
                    Radius 85 meter • Kategori Sama (Infrastruktur Jalan)
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-3.5 shadow-sm flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-primary">
                    #TKT-2026-0412
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary-fixed text-secondary font-bold">
                    Diproses Dinas PU
                  </span>
                </div>
                <p className="text-xs font-bold text-on-surface">
                  &ldquo;Aspal amblas di depan halte Trans Lampung&rdquo;
                </p>
              </div>

              <button
                type="button"
                disabled={supported}
                onClick={() => {
                  setSupporters((s) => s + 1);
                  setSupported(true);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-bold text-xs flex items-center justify-center gap-2 shadow-sm disabled:opacity-70 cursor-pointer"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>
                  {supported
                    ? `Sudah Anda Dukung (${supporters} Warga)`
                    : `Dukung Laporan Ini (${supporters} Warga Mendukung)`}
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <CitizenFooter />
    </div>
  );
}
