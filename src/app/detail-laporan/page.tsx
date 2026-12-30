"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle2,
  Star,
  ShieldCheck,
  Building2,
} from "lucide-react";
import CitizenNavbar from "@/components/CitizenNavbar";
import CitizenFooter from "@/components/CitizenFooter";
import { INITIAL_TICKETS } from "@/lib/data";

function DetailLaporanContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || INITIAL_TICKETS[0].id;
  const ticket =
    INITIAL_TICKETS.find((t) => t.id === id) || INITIAL_TICKETS[0];

  const [rating, setRating] = useState<number>(ticket.rating || 0);
  const [feedback, setFeedback] = useState("");
  const [submittedRating, setSubmittedRating] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <CitizenNavbar />

      <main className="flex-1 pt-20">
        <section className="bg-surface-container-low px-4 sm:px-6 py-6 border-b border-surface-container">
          <div className="max-w-5xl mx-auto flex flex-col gap-2">
            <Link
              href="/laporan-saya"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline self-start"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Laporan Saya</span>
            </Link>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="font-display text-2xl font-extrabold text-primary">
                {ticket.title}
              </h1>
              <span className="font-mono text-sm font-bold px-3 py-1 rounded-lg bg-primary text-on-primary">
                #{ticket.id}
              </span>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Details & Before/After */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-secondary-fixed text-secondary text-xs font-bold">
                  Status: {ticket.status}
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container text-primary text-xs font-bold">
                  {ticket.category}
                </span>
                <span className="text-xs text-on-surface-variant ml-auto">
                  {ticket.createdAt}
                </span>
              </div>

              <p className="text-sm text-on-surface leading-relaxed">
                {ticket.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-surface-container-low flex items-center gap-2.5 text-xs">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <div>
                    <div className="font-bold text-on-surface">{ticket.location}</div>
                    <div className="font-mono text-[11px] text-on-surface-variant">
                      {ticket.coords}
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low flex items-center gap-2.5 text-xs">
                  <Building2 className="w-4 h-4 text-secondary shrink-0" />
                  <div>
                    <div className="font-bold text-on-surface">{ticket.opd}</div>
                    <div className="text-[11px] text-on-surface-variant">
                      {ticket.slaRemaining}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Photos */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container flex flex-col gap-3">
              <h3 className="font-display text-base font-bold text-primary">
                Dokumentasi Lapangan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative h-48 rounded-xl overflow-hidden bg-surface-container-high">
                  <img
                    src={ticket.imageBefore}
                    alt="Foto Sebelum"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-error text-on-error text-[10px] font-bold">
                    SEBELUM PERBAIKAN
                  </span>
                </div>
                {ticket.imageAfter ? (
                  <div className="relative h-48 rounded-xl overflow-hidden bg-surface-container-high">
                    <img
                      src={ticket.imageAfter}
                      alt="Foto Sesudah"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#15803D] text-white text-[10px] font-bold">
                      SESUDAH DITANGANI
                    </span>
                  </div>
                ) : (
                  <div className="h-48 rounded-xl bg-surface-container-low border-2 border-dashed border-outline-variant flex flex-col items-center justify-center text-center p-4">
                    <Clock className="w-6 h-6 text-secondary mb-1" />
                    <span className="text-xs font-bold text-on-surface">
                      Menunggu Foto Penyelesaian
                    </span>
                    <span className="text-[11px] text-on-surface-variant">
                      Satgas OPD akan mengunggah bukti setelah pekerjaan tuntas.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Timeline & Rating */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container flex flex-col gap-4">
              <h3 className="font-display text-base font-bold text-primary flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span>Kronologi Penanganan</span>
              </h3>
              <div className="flex flex-col gap-4 pl-4 border-l-2 border-surface-container-highest">
                <div>
                  <div className="text-xs font-bold text-primary">
                    1. Laporan Diterima Sistem
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    Terverifikasi NIK • {ticket.createdAt}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary">
                    2. Disposisi ke {ticket.opd}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    Surat Perintah Kerja (SPK) diterbitkan otomatis
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-secondary">
                    3. Status Saat Ini: {ticket.status}
                  </div>
                  <div className="text-[11px] text-on-surface-variant">
                    {ticket.slaRemaining}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Rating */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container flex flex-col gap-3">
              <h3 className="font-display text-base font-bold text-primary">
                Penilaian Kepuasan Layanan
              </h3>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating
                          ? "fill-secondary-container text-secondary-container"
                          : "text-outline-variant"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                rows={2}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Tulis ulasan Anda untuk kinerja OPD..."
                className="w-full p-2.5 rounded-xl bg-surface-container-low text-xs focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {submittedRating ? (
                <div className="text-xs font-bold text-[#15803D] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Terima kasih atas penilaian Anda!</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubmittedRating(true)}
                  className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs font-bold cursor-pointer"
                >
                  Kirim Penilaian
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      <CitizenFooter />
    </div>
  );
}

export default function DetailLaporanPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Memuat detail...</div>}>
      <DetailLaporanContent />
    </Suspense>
  );
}
