"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ShieldAlert,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  Building2,
  UserPlus,
  CreditCard,
} from "lucide-react";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");

  const [mode, setMode] = useState<"warga-login" | "warga-register" | "admin-login">(
    redirectParam?.startsWith("/admin") ? "admin-login" : "warga-login"
  );

  const [identifier, setIdentifier] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const switchMode = (next: typeof mode) => {
    setMode(next);
    setError(null);
    setSuccessMsg(null);
    setIdentifier("");
    setName("");
    setPassword("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === "warga-register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nik: identifier, name, password }),
        });
        const data = await res.json();
        setLoading(false);
        if (!res.ok || !data.success) {
          setError(data.message || "Pendaftaran gagal.");
          return;
        }
        setSuccessMsg(data.message);
        setMode("warga-login");
        setPassword("");
        return;
      }

      const loginType = mode === "admin-login" ? "admin" : "warga";
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password, loginType }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || "Autentikasi gagal.");
        setLoading(false);
        return;
      }

      if (data.userType === "admin") {
        router.push(redirectParam || "/admin");
      } else {
        router.push(redirectParam || "/");
      }
      router.refresh();
    } catch {
      setError("Terjadi kesalahan jaringan saat menghubungi server.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-tertiary via-primary to-primary-container flex flex-col justify-between p-4 sm:p-8 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary-container/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary-fixed/10 blur-3xl pointer-events-none" />

      {/* Top Bar */}
      <div className="max-w-5xl w-full mx-auto flex items-center justify-between z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-md transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
        <div className="hidden sm:flex items-center gap-2 text-xs text-on-primary-container font-mono">
          <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse" />
          <span>SIGAP KOTA • MYSQL AUTHENTICATION</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="max-w-5xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden z-10">
        {/* Left Info Panel */}
        <div className="lg:col-span-5 bg-tertiary text-on-tertiary p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/20 text-secondary-container text-xs font-bold mb-6">
              <ShieldAlert className="w-4 h-4" />
              <span>AKSES TERKENDALI</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Masuk ke Sistem SIGAP KOTA
            </h1>
            <p className="text-sm text-on-tertiary-container mt-3 leading-relaxed">
              Masyarakat wajib mendaftar menggunakan NIK (16 digit) terlebih
              dahulu sebelum melapor. Aparatur Pemda masuk menggunakan akun Admin.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-white/15 shadow-lg">
              <img
                src="/menara-siger.jpg"
                alt="Menara Siger Lampung"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tertiary/90 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs">
                <span className="font-bold text-white">Menara Siger</span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-extrabold">
                  PROVINSI LAMPUNG
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-on-tertiary-container">
              <Building2 className="w-4 h-4 text-secondary-container shrink-0" />
              <span>Pemda Bandar Lampung &amp; Universitas Teknokrat Indonesia</span>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          {/* 3-Tab Switcher */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-surface-container-low rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => switchMode("warga-login")}
              className={`py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                mode === "warga-login"
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Login Warga</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode("warga-register")}
              className={`py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                mode === "warga-register"
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Daftar Warga</span>
            </button>
            <button
              type="button"
              onClick={() => switchMode("admin-login")}
              className={`py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                mode === "admin-login"
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Login Admin</span>
            </button>
          </div>

          <div className="mb-5">
            <h2 className="font-display text-2xl font-bold text-primary">
              {mode === "warga-login"
                ? "Login Masyarakat (NIK)"
                : mode === "warga-register"
                ? "Daftar Akun Warga Baru"
                : "Login Aparatur / Admin"}
            </h2>
            <p className="text-sm text-on-surface-variant mt-1">
              {mode === "warga-login"
                ? "Masukkan NIK 16 digit dan kata sandi yang sudah terdaftar."
                : mode === "warga-register"
                ? "Daftarkan NIK Anda untuk dapat membuat dan memantau laporan."
                : "Masukkan username dan kata sandi Admin Command Center."}
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3.5 rounded-xl bg-error-container text-on-error-container text-sm font-medium flex items-start gap-2.5">
              <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3.5 rounded-xl bg-green-100 text-[#15803D] text-sm font-medium flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === "warga-register" && (
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                  Nama Lengkap Sesuai KTP
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                {mode === "admin-login" ? "Username Admin" : "NIK (16 Digit)"}
              </label>
              <div className="relative">
                <CreditCard className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  maxLength={mode === "admin-login" ? 50 : 16}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    mode === "admin-login"
                      ? "admin"
                      : "1871011405920003"
                  }
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/60 text-sm font-mono text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPwd ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface cursor-pointer"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full py-3.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-secondary-container" />
              <span>
                {loading
                  ? "Memproses..."
                  : mode === "warga-login"
                  ? "Masuk sebagai Warga"
                  : mode === "warga-register"
                  ? "Daftar Akun Warga"
                  : "Masuk ke Command Center"}
              </span>
            </button>
          </form>
        </div>
      </div>

      <div className="text-center text-xs text-on-primary-container z-10">
        SIGAP KOTA • Sistem Informasi Geospasial Pengaduan Warga Terpadu
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-tertiary flex items-center justify-center text-white text-sm">
          Memuat halaman autentikasi...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
