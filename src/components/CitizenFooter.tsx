import React from "react";
import Link from "next/link";
import { PhoneCall, Shield, Clock, Database, MapPin, Mail, Headphones } from "lucide-react";

export default function CitizenFooter() {
  return (
    <footer className="w-full bg-tertiary text-on-tertiary mt-auto">
      <div className="h-1 bg-secondary-container w-full" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                <MapPin className="w-4 h-4" />
              </div>
              <span className="font-display text-lg font-bold text-surface-bright">
                SIGAP KOTA
              </span>
            </div>
            <p className="text-xs text-on-tertiary-container leading-relaxed">
              Sistem Pengaduan Warga Terpadu Berbasis Peta untuk Pemerintah Daerah
              Kota Bandar Lampung. Menjembatani aspirasi warga menuju pelayanan
              publik yang responsif, transparan, dan akuntabel.
            </p>
            <div className="text-xs text-on-tertiary-container">
              <span className="text-secondary-container font-semibold">Kolaborasi:</span>{" "}
              Universitas Teknokrat Indonesia
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-surface-bright uppercase tracking-wider">
              Tautan Layanan Cepat
            </h4>
            <ul className="flex flex-col gap-2 text-xs text-on-tertiary-container">
              <li>
                <a href="tel:112" className="hover:text-secondary-container flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5" /> Layanan Darurat 112
                </a>
              </li>
              <li>
                <Link href="/laporan-saya" className="hover:text-secondary-container flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Lacak Status Pengaduan
                </Link>
              </li>
              <li>
                <Link href="/buat-laporan" className="hover:text-secondary-container flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Standar Layanan (SLA)
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-secondary-container flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" /> Login Aparatur Pemda
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-surface-bright uppercase tracking-wider">
              Pos Komando &amp; Kontak
            </h4>
            <div className="flex flex-col gap-2 text-xs text-on-tertiary-container">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-secondary-container shrink-0 mt-0.5" />
                Gedung Command Center Pemda &amp; Pelayanan Terpadu Satu Pintu
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-secondary-container shrink-0" />
                aduan@kotasigap.go.id
              </p>
              <p className="flex items-center gap-1.5">
                <Headphones className="w-4 h-4 text-secondary-container shrink-0" />
                Call Center: (0721) 14022 / 112
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold text-surface-bright uppercase tracking-wider">
              Kemitraan Akademik
            </h4>
            <div className="p-3 rounded-xl bg-tertiary-container/80 text-on-tertiary-container text-xs">
              <p className="font-bold text-surface-bright">
                Fakultas Teknik &amp; Ilmu Komputer
              </p>
              <p className="mt-1">
                Universitas Teknokrat Indonesia — ASEAN&apos;s Best Private University
              </p>
              <div className="mt-2 pt-2 border-t border-outline/20 text-[11px] text-tertiary-fixed-dim">
                Riset Implementasi Geospasial &amp; AI Tata Kelola Kota
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-outline/20 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-on-tertiary-container">
          <p>
            Copyright©2026 by Nabila (24311149) &amp; Dr. Erliyan Redy Susanto, M.Kom
          </p>
          <p className="text-[11px]">
            Dikembangkan bersama Pemerintah Daerah Kota Bandar Lampung &amp; UTI.
          </p>
        </div>
      </div>
    </footer>
  );
}
