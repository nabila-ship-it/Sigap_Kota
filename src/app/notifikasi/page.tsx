"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck, Settings, Trash2, X } from "lucide-react";
import CitizenNavbar from "@/components/CitizenNavbar";
import CitizenFooter from "@/components/CitizenFooter";
import { INITIAL_NOTIFICATIONS, NotificationItem } from "@/lib/data";

export default function NotifikasiPage() {
  const [items, setItems] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState<"semua" | "belum" | "status" | "lapangan" | "pengumuman">("semua");
  const [prefOpen, setPrefOpen] = useState(false);

  const unreadCount = items.filter((n) => !n.read).length;

  const filtered = items.filter((n) => {
    if (filter === "belum") return !n.read;
    if (filter === "semua") return true;
    return n.type === filter;
  });

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const removeNotif = (id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <CitizenNavbar unreadCount={unreadCount} />

      <main className="flex-1 pt-20">
        <section className="bg-surface-container-low px-4 sm:px-6 py-8 border-b border-surface-container">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-primary flex items-center gap-2">
                <Bell className="w-6 h-6 text-secondary-container" />
                <span>Pusat Notifikasi</span>
              </h1>
              <p className="text-sm text-on-surface-variant mt-1">
                Pembaruan status laporan, disposisi OPD, dan pengumuman resmi Pemkot.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={markAllRead}
                className="px-3.5 py-2 rounded-xl bg-surface-container-lowest hover:bg-surface-container text-primary text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCheck className="w-4 h-4" />
                <span>Tandai Semua Dibaca</span>
              </button>
              <button
                type="button"
                onClick={() => setPrefOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Settings className="w-4 h-4" />
                <span>Preferensi</span>
              </button>
            </div>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-5">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "semua", label: "Semua" },
              { id: "belum", label: `Belum Dibaca (${unreadCount})` },
              { id: "status", label: "Perubahan Status" },
              { id: "lapangan", label: "Tindak Lanjut Lapangan" },
              { id: "pengumuman", label: "Pengumuman Pemkot" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFilter(t.id as typeof filter)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  filter === t.id
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {filtered.map((n) => (
              <div
                key={n.id}
                className={`p-5 rounded-2xl border transition-all flex items-start justify-between gap-4 ${
                  n.read
                    ? "bg-surface-container-lowest border-surface-container"
                    : "bg-primary-fixed/30 border-primary/20 shadow-sm"
                }`}
              >
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-secondary-container" />
                    )}
                    <h3 className="font-display text-sm font-bold text-primary">
                      {n.title}
                    </h3>
                  </div>
                  <p className="text-xs text-on-surface-variant">{n.message}</p>
                  <div className="flex items-center gap-3 mt-1 text-[11px] text-outline">
                    <span>{n.time}</span>
                    {n.ticketId && (
                      <Link
                        href={`/detail-laporan?id=${n.ticketId}`}
                        className="text-primary font-bold hover:underline"
                      >
                        Lihat Tiket #{n.ticketId} →
                      </Link>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeNotif(n.id)}
                  className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container/40 cursor-pointer"
                  title="Hapus Notifikasi"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {prefOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-primary">
                Preferensi Saluran Notifikasi
              </h3>
              <button
                type="button"
                onClick={() => setPrefOpen(false)}
                className="p-1 rounded-lg hover:bg-surface-container cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                <span className="font-semibold">WhatsApp Gateway Bot</span>
                <input type="checkbox" defaultChecked />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                <span className="font-semibold">SMS Darurat Siaga 1</span>
                <input type="checkbox" defaultChecked />
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl bg-surface-container-low">
                <span className="font-semibold">Web Push Browser</span>
                <input type="checkbox" defaultChecked />
              </label>
            </div>
            <button
              type="button"
              onClick={() => setPrefOpen(false)}
              className="w-full py-2.5 rounded-xl bg-primary text-on-primary font-bold text-sm cursor-pointer"
            >
              Simpan Preferensi
            </button>
          </div>
        </div>
      )}

      <CitizenFooter />
    </div>
  );
}
