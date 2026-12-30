import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md bg-surface-container-lowest p-8 rounded-3xl shadow-lg border border-surface-container flex flex-col gap-4">
        <span className="font-mono text-sm font-bold text-secondary">404 • HALAMAN TIDAK DITEMUKAN</span>
        <h1 className="font-display text-2xl font-extrabold text-primary">
          Halaman Tidak Tersedia
        </h1>
        <p className="text-sm text-on-surface-variant">
          Rute yang Anda tuju tidak ditemukan pada sistem SIGAP KOTA.
        </p>
        <Link
          href="/"
          className="mt-2 py-2.5 px-5 rounded-xl bg-primary text-on-primary text-sm font-bold"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
