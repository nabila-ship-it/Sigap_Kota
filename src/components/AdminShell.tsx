"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Inbox,
  Map,
  Database,
  ShieldCheck,
  LogOut,
  Globe,
  Menu,
  X,
  Building2,
  Users,
} from "lucide-react";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const navItems = [
    { href: "/admin", label: "Antrean Verifikasi", icon: Inbox, badge: "14 Baru" },
    { href: "/admin/peta-sebaran", label: "Peta Sebaran Laporan", icon: Map },
    { href: "/admin/master-data", label: "Master Data & SLA", icon: Database },
    { href: "/admin/kelola-admin", label: "Kelola Administrator", icon: Users },
    { href: "/admin/audit-log", label: "Audit Log Sistem", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-tertiary text-on-tertiary flex flex-col justify-between shadow-xl transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="px-6 py-5 flex items-center justify-between bg-tertiary-container">
            <div className="flex items-center gap-3">
              <img
                src="/logo-lampung.webp"
                alt="Lambang Daerah Lampung"
                className="h-9 w-auto object-contain"
              />
              <div>
                <div className="font-display text-base font-extrabold text-white tracking-tight">
                  SIGAP KOTA
                </div>
                <div className="text-[11px] text-on-tertiary-container">
                  Command Center Pemda
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-on-tertiary-container hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 px-3 py-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? "bg-primary-container text-white shadow-sm"
                      : "text-on-tertiary-container hover:bg-tertiary-container hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 flex flex-col gap-3">
          <div className="p-4 rounded-xl bg-tertiary-container text-white">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-on-tertiary-container">SLA Command Center</span>
              <span className="font-bold text-secondary-fixed-dim">89%</span>
            </div>
            <div className="text-xs font-semibold mb-2">Target: &lt; 120 Menit</div>
            <div className="w-full h-1.5 rounded-full bg-tertiary overflow-hidden">
              <div className="h-full bg-secondary-container rounded-full w-[89%]" />
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-error/20 hover:bg-error text-error-container hover:text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Sesi Admin</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        <header className="sticky top-0 z-40 h-20 bg-surface/90 backdrop-blur-xl border-b border-surface-container px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-surface-container"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#15803D] animate-pulse" />
              <span>Sistem Aktif • RTK GPS</span>
            </div>
            <div className="text-right hidden md:block">
              <div className="text-xs font-bold text-on-surface">
                Rian Hidayat, S.STP
              </div>
              <div className="text-[11px] text-on-surface-variant">
                Super Admin Command Center
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs">
              RH
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
