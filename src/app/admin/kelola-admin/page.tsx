"use client";

import React, { useState, useEffect } from "react";
import { UserPlus, ShieldCheck, X, CheckCircle2 } from "lucide-react";
import AdminShell from "@/components/AdminShell";

interface AdminAccount {
  id: number;
  identifier: string;
  name: string;
  nip: string | null;
}

export default function KelolaAdminPage() {
  const [admins, setAdmins] = useState<AdminAccount[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [newName, setNewName] = useState("");
  const [newNip, setNewNip] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const loadAdmins = async () => {
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (data.success && Array.isArray(data.admins)) {
        setAdmins(data.admins);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: newUsername,
        name: newName,
        nip: newNip,
        password: newPassword,
      }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setNewUsername("");
      setNewName("");
      setNewNip("");
      setNewPassword("");
      setModalOpen(false);
      setSuccessMsg("Administrator baru berhasil ditambahkan ke database MySQL.");
      loadAdmins();
    } else {
      setErrorMsg(data.message || "Gagal menambahkan administrator.");
    }
  };

  return (
    <AdminShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-primary flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-secondary" />
              <span>Kelola Administrator</span>
            </h1>
            <p className="text-sm text-on-surface-variant">
              Tambah dan kelola akun administrator Command Center pada database MySQL.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container text-xs font-bold shadow-sm flex items-center gap-1.5 self-start cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Tambah Administrator</span>
          </button>
        </div>

        {successMsg && (
          <div className="p-3.5 rounded-xl bg-green-100 text-[#15803D] text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-primary">
              Daftar Akun Administrator Aktif
            </h2>
            <span className="px-2.5 py-1 rounded-full bg-surface-container text-primary text-xs font-bold">
              {admins.length} Admin
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {admins.map((adm) => (
              <div
                key={adm.id}
                className="p-4 rounded-xl bg-surface-container-low border border-surface-container flex flex-col gap-1.5"
              >
                <div className="font-bold text-sm text-primary">{adm.name}</div>
                <div className="font-mono text-xs text-on-surface-variant">
                  Username: <strong className="text-on-surface">{adm.identifier}</strong>
                </div>
                {adm.nip && (
                  <div className="font-mono text-[11px] text-outline">
                    NIP: {adm.nip}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAddAdmin}
            className="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-primary">
                Tambah Administrator Baru
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg hover:bg-surface-container cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-error-container text-on-error-container text-xs font-bold">
                {errorMsg}
              </div>
            )}
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-xs font-bold">Username Admin *</label>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="misal: operator2"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-surface-container-low text-sm font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Nama Aparatur"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-surface-container-low text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold">NIP (Opsional)</label>
                <input
                  type="text"
                  value={newNip}
                  onChange={(e) => setNewNip(e.target.value)}
                  placeholder="19950821 201902 2 009"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-surface-container-low text-sm font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold">Kata Sandi *</label>
                <input
                  type="password"
                  required
                  minLength={4}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimal 4 karakter"
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-surface-container-low text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-primary text-on-primary font-bold text-sm cursor-pointer"
            >
              Simpan Administrator
            </button>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
