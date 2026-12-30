"use client";

import React, { useState } from "react";
import {
  PlusCircle,
  X,
  CheckCircle2,
  Database,
  Building2,
  Shield,
  MapPin,
} from "lucide-react";
import AdminShell from "@/components/AdminShell";
import {
  MASTER_CATEGORIES,
  MASTER_OPDS,
  RBAC_ROLES,
  CategoryMaster,
} from "@/lib/data";

export default function AdminMasterDataPage() {
  const [activeTab, setActiveTab] = useState<"kategori" | "opd" | "rbac" | "wilayah">(
    "kategori"
  );
  const [categories, setCategories] = useState<CategoryMaster[]>(MASTER_CATEGORIES);
  const [modalOpen, setModalOpen] = useState(false);

  // New Category Form
  const [newCode, setNewCode] = useState("INFRA-BRG-05");
  const [newName, setNewName] = useState("Jembatan Retak / Rusak Parah");
  const [newOpd, setNewOpd] = useState("Dinas PUPR");

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    setCategories((prev) => [
      {
        code: newCode,
        name: newName,
        subLabel: "Infrastruktur Vital & Jembatan",
        opd: newOpd,
        opdUnit: "Bidang Bina Marga",
        slaReview: "30 Mnt",
        slaExec: "24 Jam",
        urgency: "Kritis",
        active: true,
      },
      ...prev,
    ]);
    setModalOpen(false);
  };

  return (
    <AdminShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-primary">
              Master Data Sistem SIGAP KOTA
            </h1>
            <p className="text-sm text-on-surface-variant">
              Konfigurasi kategori laporan, matriks SLA, OPD teknis, RBAC, dan wilayah.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs font-bold shadow-sm flex items-center gap-2 self-start cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-secondary-container" />
            <span>+ Tambah Kategori Baru</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 bg-surface-container-lowest p-2 rounded-2xl border border-surface-container">
          {[
            { id: "kategori", label: "Kategori & Aturan SLA", icon: Database },
            { id: "opd", label: "OPD Teknis (12)", icon: Building2 },
            { id: "rbac", label: "Hak Akses (RBAC)", icon: Shield },
            { id: "wilayah", label: "Wilayah (20 Kec)", icon: MapPin },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
                  activeTab === tab.id
                    ? "bg-primary text-on-primary shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Kategori */}
        {activeTab === "kategori" && (
          <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase">
                    <th className="py-3.5 px-4 font-bold">Kategori &amp; Kode</th>
                    <th className="py-3.5 px-4 font-bold">OPD Default</th>
                    <th className="py-3.5 px-4 font-bold text-center">SLA Telaah</th>
                    <th className="py-3.5 px-4 font-bold text-center">SLA Eksekusi</th>
                    <th className="py-3.5 px-4 font-bold text-center">Urgensi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low text-sm">
                  {categories.map((c) => (
                    <tr key={c.code} className="hover:bg-surface-container-low/50">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-primary">{c.name}</div>
                        <div className="font-mono text-[11px] text-on-surface-variant">
                          {c.code} • {c.subLabel}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-xs">{c.opd}</div>
                        <div className="text-[11px] text-on-surface-variant">
                          {c.opdUnit}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono text-xs font-bold">
                        {c.slaReview}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono text-xs font-bold text-secondary">
                        {c.slaExec}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-[11px] font-bold">
                          {c.urgency}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: OPD */}
        {activeTab === "opd" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MASTER_OPDS.map((opd) => (
              <div
                key={opd.id}
                className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container shadow-sm flex flex-col gap-3"
              >
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-base font-bold text-primary">
                    {opd.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-green-100 text-[#15803D] text-[11px] font-bold">
                    {opd.status}
                  </span>
                </div>
                <div className="text-xs text-on-surface-variant">
                  <div>PIC: {opd.pic}</div>
                  <div className="font-semibold text-primary mt-0.5">
                    Hotline: {opd.hotline}
                  </div>
                </div>
                <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#15803D] h-full"
                    style={{ width: `${opd.slaRate}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] font-bold text-on-surface-variant">
                  <span>{opd.personnel} Personel</span>
                  <span>SLA: {opd.slaRate}%</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: RBAC */}
        {activeTab === "rbac" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {RBAC_ROLES.map((r) => (
              <div
                key={r.code}
                className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${r.badgeColor}`}
                  >
                    {r.code}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-primary">{r.name}</div>
                    <div className="text-xs text-on-surface-variant">
                      {r.description}
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-surface-container text-primary text-xs font-bold shrink-0">
                  {r.accounts} Akun
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Wilayah */}
        {activeTab === "wilayah" && (
          <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-primary">
            {[
              "Kedaton (8 Kel)",
              "Labuhan Ratu (6 Kel)",
              "Tanjung Karang Pusat (7 Kel)",
              "Enggal (6 Kel)",
              "Rajabasa (7 Kel)",
              "Sukarame (6 Kel)",
              "Way Halim (6 Kel)",
              "Teluk Betung Selatan (6 Kel)",
            ].map((kec) => (
              <div key={kec} className="p-3 rounded-xl bg-surface-container-low">
                {kec}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Tambah Kategori */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAddCategory}
            className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-primary">
                Tambah Kategori &amp; SLA Baru
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-surface-container cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-bold">Kode Kategori</label>
                <input
                  type="text"
                  required
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-surface-container-low text-sm font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold">Nama Kategori</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-surface-container-low text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold">OPD Penanggung Jawab</label>
                <input
                  type="text"
                  required
                  value={newOpd}
                  onChange={(e) => setNewOpd(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-surface-container-low text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-primary text-on-primary font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simpan Kategori</span>
            </button>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
