"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, MapPin, Clock, ArrowRight, PlusCircle } from "lucide-react";
import CitizenNavbar from "@/components/CitizenNavbar";
import CitizenFooter from "@/components/CitizenFooter";
import { INITIAL_TICKETS, Ticket, TicketStatus } from "@/lib/data";

const STATUS_TABS: Array<"Semua" | TicketStatus> = [
  "Semua",
  "Baru",
  "Terverifikasi",
  "Diproses",
  "Selesai",
];

export default function LaporanSayaPage() {
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [statusFilter, setStatusFilter] = useState<"Semua" | TicketStatus>("Semua");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/tickets")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.tickets)) {
          setTickets(data.tickets);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = tickets.filter((t) => {
    const matchStatus = statusFilter === "Semua" || t.status === statusFilter;
    const matchQuery =
      !query.trim() ||
      t.id.toLowerCase().includes(query.toLowerCase()) ||
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.location.toLowerCase().includes(query.toLowerCase());
    return matchStatus && matchQuery;
  });

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <CitizenNavbar />

      <main className="flex-1 pt-20">
        <section className="bg-surface-container-low px-4 sm:px-6 py-8 border-b border-surface-container">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-secondary uppercase tracking-wider">
                Pelacakan Tiket Warga
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-primary">
                Laporan Saya
              </h1>
              <p className="text-sm text-on-surface-variant mt-1">
                Pantau progres verifikasi, disposisi OPD, dan batas waktu SLA secara real-time.
              </p>
            </div>
            <Link
              href="/buat-laporan"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-bold text-sm shadow-sm self-start sm:self-auto"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Buat Laporan Baru</span>
            </Link>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
          {/* Filter & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-surface-container">
            <div className="flex flex-wrap items-center gap-1.5">
              {STATUS_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    statusFilter === tab
                      ? "bg-primary text-on-primary shadow-sm"
                      : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nomor tiket atau lokasi..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-surface-container-low text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Ticket Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((t) => (
              <Link
                key={t.id}
                href={`/detail-laporan?id=${t.id}`}
                className="group bg-surface-container-lowest p-5 rounded-2xl shadow-sm hover:shadow-md border border-surface-container transition-all flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary bg-surface-container px-2 py-0.5 rounded">
                      #{t.id}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        t.status === "Selesai"
                          ? "bg-green-100 text-[#15803D]"
                          : t.status === "Diproses"
                          ? "bg-secondary-fixed text-secondary"
                          : t.status === "Terverifikasi"
                          ? "bg-primary-fixed text-primary"
                          : "bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <span className="text-xs text-on-surface-variant">{t.createdAt}</span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">
                    {t.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-surface-container-low text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {t.location}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-secondary">
                    <Clock className="w-3.5 h-3.5" />
                    {t.slaRemaining}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-primary">
                  <span>OPD: {t.opd}</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Lihat Detail <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <CitizenFooter />
    </div>
  );
}
