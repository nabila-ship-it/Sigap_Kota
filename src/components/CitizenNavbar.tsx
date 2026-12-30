"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  PlusCircle,
  LogIn,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Home,
  FilePlus2,
  ClipboardList,
  Map,
} from "lucide-react";

interface SessionState {
  authenticated: boolean;
  userType: "admin" | "warga" | null;
  user: { name: string; roleLabel: string } | null;
}

export default function CitizenNavbar({ unreadCount = 2 }: { unreadCount?: number }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [session, setSession] = useState<SessionState>({
    authenticated: false,
    userType: null,
    user: null,
  });

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setSession(data))
      .catch(() => {});
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setSession({ authenticated: false, userType: null, user: null });
    router.refresh();
  };

  const navLinks = [
    { href: "/", label: "Beranda", icon: Home },
    { href: "/buat-laporan", label: "Buat Laporan", icon: FilePlus2 },
    { href: "/laporan-saya", label: "Laporan Saya", icon: ClipboardList },
    { href: "/notifikasi", label: "Notifikasi", icon: Bell },
  ];

  const initials = session.user?.name
    ? session.user.name
        .split(" ")
        .slice(0, 2)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b border-primary/10 shadow-[0_4px_24px_rgba(0,32,69,0.06)]">
      {/* Top Signature Accent Line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-primary via-secondary-container to-primary" />

      <div className="h-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 relative">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/logo-lampung.webp"
            alt="Lambang Daerah Lampung"
            className="h-12 w-auto object-contain group-hover:scale-105 transition-transform"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold text-primary tracking-tight whitespace-nowrap">
                SIGAP KOTA
              </span>
              <span className="bg-gradient-to-r from-secondary-container to-secondary-fixed-dim text-on-secondary-container text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs whitespace-nowrap">
                UTI MITRA
              </span>
            </div>
            <span className="text-[11px] font-medium text-on-surface-variant hidden md:inline-block whitespace-nowrap">
              Pemda Bandar Lampung &amp; Universitas Teknokrat Indonesia
            </span>
          </div>
        </Link>

        {/* Desktop Nav - Centered Pill with Icons (flex flow, never overlaps) */}
        <nav className="hidden xl:flex mx-auto items-center gap-1 p-1.5 bg-surface-container-low/90 rounded-2xl border border-primary/10 shadow-inner">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/#")
                ? false
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (item.href === "/#peta-sebaran" && pathname === "/") {
                    e.preventDefault();
                    document
                      .getElementById("peta-sebaran")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  active
                    ? "bg-primary text-on-primary shadow-md shadow-primary/20"
                    : "text-on-surface-variant hover:text-primary hover:bg-white/80"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? "text-secondary-container" : ""}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions (Desktop) */}
        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          <Link
            href="/notifikasi"
            className="relative p-2.5 rounded-xl bg-surface-container-low/70 hover:bg-surface-container text-on-surface-variant hover:text-primary transition-colors border border-transparent hover:border-primary/10"
            title="Pusat Notifikasi"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-error text-on-error text-[9px] font-extrabold ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </Link>

          <Link
            href="/buat-laporan"
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-secondary-container to-secondary-fixed-dim hover:brightness-105 text-on-secondary-container text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-md shadow-secondary-container/25 transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Buat Laporan</span>
          </Link>

          {session.authenticated && session.user ? (
            <div className="flex items-center gap-2 pl-2 border-l border-outline-variant/40">
              {session.userType === "admin" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shadow-sm hover:bg-primary-container transition-colors whitespace-nowrap"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-secondary-container" />
                  <span>Command Center</span>
                </Link>
              )}
              <div className="flex items-center gap-2 bg-surface-container-low/90 border border-primary/10 rounded-full pl-1.5 pr-3 py-1">
                <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-[11px] font-extrabold">
                  {initials}
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-on-surface leading-tight whitespace-nowrap">
                    {session.user.name}
                  </span>
                  <span className="text-[10px] text-secondary font-semibold leading-none whitespace-nowrap">
                    {session.user.roleLabel}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="p-2.5 rounded-xl bg-error-container/60 hover:bg-error text-on-error-container hover:text-white transition-colors cursor-pointer"
                title="Keluar"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs font-bold transition-all shadow-md shadow-primary/20 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5 text-secondary-container" />
              <span>Masuk</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Button Only */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="xl:hidden p-2.5 rounded-xl bg-surface-container-low text-primary hover:bg-surface-container"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white/95 backdrop-blur-xl border-t border-surface-container px-4 py-4 flex flex-col gap-2 shadow-xl">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-semibold text-on-surface hover:bg-surface-container-low flex items-center gap-2.5"
              >
                <Icon className="w-4 h-4 text-primary" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          {session.authenticated && session.user ? (
            <div className="mt-2 pt-3 border-t border-surface-container flex flex-col gap-2">
              <div className="px-3 py-2 rounded-xl bg-surface-container-low flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-on-surface">
                    {session.user.name}
                  </div>
                  <div className="text-[10px] text-secondary font-semibold">
                    {session.user.roleLabel}
                  </div>
                </div>
              </div>
              {session.userType === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold"
                >
                  <ShieldCheck className="w-4 h-4 text-secondary-container" />
                  <span>Command Center</span>
                </Link>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-error-container text-on-error-container text-sm font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold"
            >
              <LogIn className="w-4 h-4 text-secondary-container" />
              <span>Masuk (Warga / Admin)</span>
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
