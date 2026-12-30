"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Megaphone,
  ShieldCheck,
  Gauge,
  AlertTriangle,
  ArrowRight,
  Clock,
  ThumbsUp,
  MapPin,
  PhoneCall,
  CheckCircle2,
  Plus,
  Minus,
  LocateFixed,
  Layers,
  Star,
} from "lucide-react";
import CitizenNavbar from "@/components/CitizenNavbar";
import CitizenFooter from "@/components/CitizenFooter";
import { INITIAL_TICKETS, Ticket } from "@/lib/data";

const MAP_CATEGORIES = [
  "Semua Kategori",
  "Jalan Rusak",
  "Sampah & Kebersihan",
  "PJU Padam",
  "Drainase / Banjir",
];

const LAMPUNG_SLIDES = [
  {
    src: "/menara-siger.jpg",
    title: "Menara Siger • Provinsi Lampung",
    badge: "SAI BUMI RUWA JURAI",
  },
  {
    src: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80",
    title: "Gajah Sumatera • Way Kambas",
    badge: "KONSERVASI LAMPUNG",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    title: "Teluk Lampung • Pantai Pahawang",
    badge: "PESONA BAHARI",
  },
  {
    src: "/tugu-adipura.jpg",
    title: "Tugu Adipura • Bandar Lampung",
    badge: "BANDAR LAMPUNG",
  },
];

export default function HomePage() {
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [lookupQuery, setLookupQuery] = useState("");
  const [lookupResult, setLookupResult] = useState<Ticket | null | "NOT_FOUND">(null);
  const [selectedCategory, setSelectedCategory] = useState("Semua Kategori");
  const [activePinId, setActivePinId] = useState<string>(INITIAL_TICKETS[0].id);
  const [mapZoom, setMapZoom] = useState(14);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % LAMPUNG_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const filteredMapTickets =
    selectedCategory === "Semua Kategori"
      ? tickets
      : tickets.filter((t) => t.category === selectedCategory);

  const activeTicket =
    filteredMapTickets.find((t) => t.id === activePinId) ||
    filteredMapTickets[0] ||
    tickets[0];

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = lookupQuery.trim().toUpperCase().replace("#", "");
    if (!q) return;
    const found = tickets.find((t) => t.id.toUpperCase().includes(q));
    setLookupResult(found || "NOT_FOUND");
  };

  const handleSupport = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, supporters: t.supporters + 1 } : t))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <CitizenNavbar />

      <main className="flex-1 pt-20">
        {/* Hero Banner */}
        <section className="relative w-full bg-gradient-to-r from-primary via-primary-container to-tertiary text-on-primary px-4 sm:px-6 py-12 overflow-hidden shadow-md">
          <div className="absolute -right-20 -top-24 w-96 h-96 rounded-full bg-secondary-container/10 blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 -bottom-20 w-80 h-80 rounded-full bg-surface-tint/15 blur-2xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="flex-1 flex flex-col items-start gap-4 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
                <span className="text-[11px] font-bold text-secondary-fixed uppercase tracking-wider">
                  Kanal Aspirasi Digital Presisi Pemda
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-surface-bright tracking-tight max-w-2xl leading-tight">
                Suara Anda Membangun Kota Lebih Baik dan Tanggap.
              </h1>

              <p className="text-base text-on-primary-container max-w-xl leading-relaxed">
                Layanan pelaporan berbasis koordinat geospasial real-time. Setiap
                aduan langsung didisposisikan ke Organisasi Perangkat Daerah (OPD)
                teknis terkait dengan pemantauan SLA terbuka.
              </p>

              <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-2">
                <Link
                  href="/buat-laporan"
                  className="group inline-flex items-center justify-center gap-2.5 bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-bold text-base px-7 py-3.5 rounded-xl shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <Megaphone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Laporkan Masalah Sekarang</span>
                </Link>
                <div className="flex items-center gap-2 text-on-primary-container text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-secondary-fixed" />
                  <span>Privasi Terlindungi &amp; Terverifikasi NIK</span>
                </div>
              </div>

              {/* Interactive Quick Ticket Lookup */}
              <form
                onSubmit={handleLookup}
                className="w-full max-w-lg mt-3 bg-white/15 backdrop-blur-md p-1.5 rounded-2xl shadow-inner flex flex-col sm:flex-row items-center gap-1.5"
              >
                <div className="flex items-center gap-2 pl-3 flex-1 w-full text-surface-bright">
                  <Search className="w-4 h-4 text-surface-dim shrink-0" />
                  <input
                    type="text"
                    value={lookupQuery}
                    onChange={(e) => setLookupQuery(e.target.value)}
                    placeholder="Lacak cepat tiket... Cth: TKT-2026-0891"
                    className="w-full bg-transparent text-sm text-surface-bright placeholder-surface-dim/70 focus:outline-none py-2"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-2.5 bg-surface-bright hover:bg-surface-container text-primary font-bold text-sm rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  Lacak Laporan
                </button>
              </form>

              {lookupResult && (
                <div className="w-full max-w-lg p-3.5 rounded-xl bg-surface-container-lowest text-on-surface shadow-lg flex items-center justify-between gap-3">
                  {lookupResult === "NOT_FOUND" ? (
                    <span className="text-xs font-medium text-error">
                      Nomor tiket tidak ditemukan. Coba: TKT-2026-0891 atau TKT-2026-0881.
                    </span>
                  ) : (
                    <>
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary">
                            #{lookupResult.id}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-secondary text-[10px] font-bold">
                            {lookupResult.status}
                          </span>
                        </div>
                        <span className="text-xs font-bold truncate mt-0.5">
                          {lookupResult.title}
                        </span>
                      </div>
                      <Link
                        href={`/detail-laporan?id=${lookupResult.id}`}
                        className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold shrink-0"
                      >
                        Detail →
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Right Telemetry & Menara Siger Showcase */}
            <div className="w-full lg:w-[400px] z-10 flex flex-col gap-4">
              {/* Slider Ciri Khas Lampung (Otomatis Berganti) */}
              <div className="relative w-full h-44 rounded-2xl overflow-hidden shadow-xl border border-secondary-container/40 group">
                {LAMPUNG_SLIDES.map((slide, idx) => (
                  <img
                    key={slide.title}
                    src={slide.src}
                    alt={slide.title}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                      idx === slideIdx ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs">
                  <span className="font-bold text-white drop-shadow">
                    {LAMPUNG_SLIDES[slideIdx].title}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-extrabold">
                    {LAMPUNG_SLIDES[slideIdx].badge}
                  </span>
                </div>
                {/* Dot Indicators */}
                <div className="absolute top-2.5 right-3 flex items-center gap-1.5">
                  {LAMPUNG_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.title}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx
                          ? "w-5 bg-secondary-container"
                          : "w-1.5 bg-white/60 hover:bg-white"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-white/15 flex flex-col gap-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gauge className="w-5 h-5 text-secondary-container" />
                    <span className="text-sm font-bold text-surface-bright">
                      Efektivitas Tindak Lanjut
                    </span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 bg-white/15 text-surface-bright rounded-md font-semibold">
                    Pekan Ini
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold text-secondary-container">
                    94.8%
                  </span>
                  <span className="text-xs text-on-primary-container">
                    aduan selesai tepat waktu
                  </span>
                </div>

                <div className="w-full flex flex-col gap-1.5">
                  <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-secondary-container h-full w-[94.8%] rounded-full" />
                  </div>
                  <div className="flex justify-between text-[11px] text-on-primary-container">
                    <span>Kecepatan Respons Rata-rata</span>
                    <span className="text-surface-bright font-bold">18.4 Jam</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-secondary-container/20 flex items-center justify-center text-secondary-container">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-primary-container">
                      Tim Reaksi Cepat Siaga
                    </span>
                    <span className="text-xs font-bold text-surface-bright">
                      12 Satgas Lapangan Aktif
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-14">
          {/* Status Summary */}
          <section className="flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                  Aktivitas Personal
                </span>
                <h2 className="font-display text-2xl font-bold text-on-surface">
                  Ringkasan Status Pengaduan Saya
                </h2>
              </div>
              <Link
                href="/laporan-saya"
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-secondary transition-colors group"
              >
                <span>Lihat Seluruh Laporan Saya</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  badge: "Baru",
                  count: "2",
                  label: "Laporan Diajukan",
                  sub: "Menunggu telaah verifikator",
                  badgeClass: "bg-surface-container-low text-on-surface-variant",
                },
                {
                  badge: "Terverifikasi",
                  count: "1",
                  label: "Tervalidasi Sistem",
                  sub: "Didisposisikan ke Dinas PUPR",
                  badgeClass: "bg-primary-fixed text-primary",
                },
                {
                  badge: "Diproses",
                  count: "3",
                  label: "Tindakan Lapangan",
                  sub: "SLA pengerjaan rata-rata 24 jam",
                  badgeClass: "bg-secondary-fixed text-secondary",
                },
                {
                  badge: "Selesai",
                  count: "12",
                  label: "Tuntas Diperbaiki",
                  sub: "4.9/5 indeks kepuasan warga",
                  badgeClass: "bg-surface-container-highest text-primary",
                },
              ].map((item) => (
                <div
                  key={item.badge}
                  className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border border-surface-container flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${item.badgeClass}`}
                    >
                      {item.badge}
                    </span>
                    <CheckCircle2 className="w-5 h-5 text-primary/40" />
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-primary">
                      {item.count}
                    </div>
                    <div className="text-xs font-semibold text-on-surface-variant mt-0.5">
                      {item.label}
                    </div>
                  </div>
                  <div className="text-[11px] text-on-surface-variant pt-2 border-t border-surface-container-low">
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Spatial Map */}
          <section id="peta-sebaran" className="scroll-mt-24 flex flex-col gap-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                  Pemetaan Geospasial Wilayah
                </span>
                <h2 className="font-display text-2xl font-bold text-on-surface">
                  Peta Sebaran Aduan Publik (Interaktif)
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-surface-container-low rounded-xl">
                {MAP_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-primary text-on-primary shadow-sm"
                        : "text-on-surface-variant hover:bg-surface-container"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full h-[520px] rounded-2xl overflow-hidden shadow-md bg-surface-container-high border border-surface-container">
              <iframe
                title="Peta Sebaran Aduan Publik"
                className="w-full h-full border-0"
                loading="lazy"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  activeTicket ? activeTicket.coords : "-5.3971, 105.2668"
                )}&z=${mapZoom}&output=embed`}
              />

              {/* Map Controls */}
              <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
                <div className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.min(19, z + 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-surface-container text-on-surface cursor-pointer"
                    title="Zoom In"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <div className="h-px bg-surface-container" />
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => Math.max(11, z - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-surface-container text-on-surface cursor-pointer"
                    title="Zoom Out"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setMapZoom(14)}
                  className="w-10 h-10 rounded-xl bg-surface-container-lowest shadow-md flex items-center justify-center hover:bg-surface-container text-primary cursor-pointer"
                  title="Reset Zoom Peta"
                >
                  <LocateFixed className="w-4 h-4" />
                </button>
              </div>

              {/* Ticket Selector Strip (Bottom-Left) */}
              <div className="absolute bottom-4 left-4 z-20 hidden sm:flex flex-col gap-1.5 max-w-xs">
                {filteredMapTickets.map((t) => {
                  const isSelected = activeTicket?.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setActivePinId(t.id);
                        setMapZoom(16);
                      }}
                      className={`px-3 py-2 rounded-xl text-left text-xs font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer ${
                        isSelected
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container-lowest/95 hover:bg-surface-container text-on-surface"
                      }`}
                    >
                      <MapPin className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-secondary-container" : "text-primary"}`} />
                      <span className="truncate">{t.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Ticket Floating Card */}
              {activeTicket && (
                <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-30 bg-surface-container-lowest/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 border border-surface-container flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-secondary-fixed text-secondary font-bold">
                        {activeTicket.status} • {activeTicket.opd}
                      </span>
                      <h4 className="font-display text-base font-bold text-on-surface mt-1 leading-snug">
                        {activeTicket.title}
                      </h4>
                    </div>
                    <span className="font-mono text-[11px] text-on-surface-variant font-bold shrink-0">
                      #{activeTicket.id}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-on-surface-variant">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-secondary" />
                      {activeTicket.slaRemaining}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-primary">
                      <ThumbsUp className="w-3.5 h-3.5 text-secondary" />
                      {activeTicket.supporters} Warga Mendukung
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSupport(activeTicket.id)}
                      className="flex-1 py-2 px-3 rounded-xl bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container text-xs font-bold transition-colors cursor-pointer"
                    >
                      + Dukung Laporan ({activeTicket.supporters})
                    </button>
                    <Link
                      href={`/detail-laporan?id=${activeTicket.id}`}
                      className="py-2 px-3 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs font-bold transition-colors"
                    >
                      Detail
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Feed & Emergency 112 */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div>
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                  Transparansi Kinerja
                </span>
                <h2 className="font-display text-2xl font-bold text-on-surface">
                  Laporan Terkini &amp; Tindak Lanjut
                </h2>
              </div>

              {tickets.slice(0, 2).map((t) => (
                <div
                  key={t.id}
                  className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container flex flex-col gap-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-surface-container-highest text-primary">
                        {t.status}
                      </span>
                      <span className="font-mono text-xs text-on-surface-variant">
                        ID: #{t.id}
                      </span>
                    </div>
                    <span className="text-xs text-on-surface-variant">{t.createdAt}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-on-surface">
                      {t.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant mt-1">
                      {t.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-surface-container-low text-xs text-on-surface-variant">
                    <span>
                      Ditangani: <strong className="text-on-surface">{t.opd}</strong>
                    </span>
                    {t.rating ? (
                      <span className="flex items-center gap-1 text-secondary font-bold">
                        <Star className="w-3.5 h-3.5 fill-secondary-container text-secondary-container" />
                        Rating Warga: {t.rating}.0/5.0
                      </span>
                    ) : (
                      <Link
                        href={`/detail-laporan?id=${t.id}`}
                        className="text-primary font-bold hover:underline"
                      >
                        Lihat Progres →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency 112 Card */}
            <div className="bg-gradient-to-br from-tertiary to-primary-container p-6 rounded-2xl shadow-md text-surface-bright flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-error flex items-center justify-center text-on-error shadow-md">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-error/20 text-error-container text-[11px] font-bold uppercase tracking-wider animate-pulse">
                  Bebas Pulsa 24 Jam
                </span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-surface-bright">
                  Panggilan Darurat 112
                </h3>
                <p className="text-xs text-tertiary-fixed-dim mt-1.5 leading-relaxed">
                  Untuk situasi gawat darurat (kebakaran, kecelakaan parah,
                  bencana banjir seketika, medis mendesak), hubungi hotline
                  langsung tanpa melalui formulir tiket.
                </p>
              </div>
              <a
                href="tel:112"
                className="w-full py-3 bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-bold text-sm rounded-xl text-center shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Hubungi 112 Sekarang</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      <CitizenFooter />
    </div>
  );
}
