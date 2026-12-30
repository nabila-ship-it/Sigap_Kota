"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Send, Clock, Search } from "lucide-react";
import AdminShell from "@/components/AdminShell";
import { INITIAL_TICKETS, Ticket, TicketStatus } from "@/lib/data";

export default function AdminDashboardPage() {
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Semua" | TicketStatus>("Semua");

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

  const updateStatus = async (id: string, nextStatus: TicketStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t))
    );
    await fetch("/api/tickets", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus }),
    }).catch(() => {});
  };

  const filtered = tickets.filter((t) => {
    const matchStatus = statusFilter === "Semua" || t.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.reporter.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <AdminShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-primary">
              Antrean Verifikasi &amp; Disposisi Tiket
            </h1>
            <p className="text-sm text-on-surface-variant">
              Telaah laporan masuk, validasi NIK pelapor, dan disposisikan ke OPD teknis.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari tiket atau pelapor..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-surface-container-lowest border border-surface-container text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2">
          {(["Semua", "Baru", "Terverifikasi", "Diproses", "Selesai"] as const).map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  statusFilter === st
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {st}
              </button>
            )
          )}
        </div>

        {/* Table */}
        <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-bold">Tiket &amp; Judul</th>
                  <th className="py-3.5 px-4 font-bold">Pelapor (NIK)</th>
                  <th className="py-3.5 px-4 font-bold">OPD Tujuan</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-4 font-bold text-right">Aksi Cepat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low text-sm">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-surface-container-low/50">
                    <td className="py-3.5 px-4">
                      <div className="font-mono text-xs font-bold text-primary">
                        #{t.id}
                      </div>
                      <div className="font-bold text-on-surface">{t.title}</div>
                      <div className="text-xs text-on-surface-variant">
                        {t.location}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-xs">{t.reporter}</div>
                      <div className="font-mono text-[11px] text-on-surface-variant">
                        {t.reporterNik}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-semibold">{t.opd}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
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
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {t.status === "Baru" && (
                          <button
                            type="button"
                            onClick={() => updateStatus(t.id, "Terverifikasi")}
                            className="px-2.5 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Verifikasi</span>
                          </button>
                        )}
                        {(t.status === "Baru" || t.status === "Terverifikasi") && (
                          <button
                            type="button"
                            onClick={() => updateStatus(t.id, "Diproses")}
                            className="px-2.5 py-1.5 rounded-lg bg-secondary-container text-on-secondary-container text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Disposisi</span>
                          </button>
                        )}
                        {t.status !== "Selesai" && (
                          <button
                            type="button"
                            onClick={() => updateStatus(t.id, "Selesai")}
                            className="px-2.5 py-1.5 rounded-lg bg-green-100 text-[#15803D] text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            <span>Selesai</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
