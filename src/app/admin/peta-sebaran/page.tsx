"use client";

import React, { useState } from "react";
import { MapPin, Clock, Building2 } from "lucide-react";
import AdminShell from "@/components/AdminShell";
import { INITIAL_TICKETS, TicketStatus } from "@/lib/data";

export default function AdminPetaSebaranPage() {
  const [statusFilter, setStatusFilter] = useState<"Semua" | TicketStatus>("Semua");
  const [selectedId, setSelectedId] = useState(INITIAL_TICKETS[0].id);

  const filtered =
    statusFilter === "Semua"
      ? INITIAL_TICKETS
      : INITIAL_TICKETS.filter((t) => t.status === statusFilter);

  const active = filtered.find((t) => t.id === selectedId) || filtered[0];

  return (
    <AdminShell>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-primary">
              Peta Sebaran Laporan (GIS Command Center)
            </h1>
            <p className="text-sm text-on-surface-variant">
              Inspeksi titik koordinat aduan warga di seluruh Kota Bandar Lampung.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["Semua", "Baru", "Terverifikasi", "Diproses", "Selesai"] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 relative h-[500px] rounded-2xl overflow-hidden shadow-md border border-surface-container bg-surface-container-high">
            <iframe
              title="Peta Sebaran Laporan GIS Admin"
              className="w-full h-full border-0"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                active ? active.coords : "-5.3971, 105.2668"
              )}&z=16&output=embed`}
            />
            <div className="absolute bottom-4 left-4 z-20 flex flex-col gap-1.5 max-w-xs">
              {filtered.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  className={`px-3 py-2 rounded-xl text-left text-xs font-bold shadow-md flex items-center gap-2 cursor-pointer transition-all ${
                    active?.id === t.id
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-lowest/95 hover:bg-surface-container text-on-surface"
                  }`}
                >
                  <MapPin
                    className={`w-3.5 h-3.5 shrink-0 ${
                      active?.id === t.id ? "text-secondary-container" : "text-primary"
                    }`}
                  />
                  <span className="truncate">{t.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container flex flex-col gap-4">
            {active ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-primary">
                    #{active.id}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-secondary text-xs font-bold">
                    {active.status}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-on-surface">
                  {active.title}
                </h3>
                <p className="text-xs text-on-surface-variant">
                  {active.description}
                </p>
                <div className="p-3 rounded-xl bg-surface-container-low text-xs flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{active.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-secondary" />
                    <span>{active.opd}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-error" />
                    <span>{active.slaRemaining}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-sm text-on-surface-variant">
                Tidak ada tiket pada filter ini.
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
