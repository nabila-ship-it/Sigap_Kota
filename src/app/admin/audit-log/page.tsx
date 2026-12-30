"use client";

import React, { useState } from "react";
import { ShieldCheck, Terminal } from "lucide-react";
import AdminShell from "@/components/AdminShell";
import { AUDIT_LOGS } from "@/lib/data";

export default function AdminAuditLogPage() {
  const [severity, setSeverity] = useState<"ALL" | "INFO" | "WARNING" | "CRITICAL">(
    "ALL"
  );

  const filtered =
    severity === "ALL"
      ? AUDIT_LOGS
      : AUDIT_LOGS.filter((l) => l.severity === severity);

  return (
    <AdminShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-primary flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-secondary" />
              <span>Audit Log Forensik SHA-256</span>
            </h1>
            <p className="text-sm text-on-surface-variant">
              Rekam jejak WORM (Write Once Read Many) node Pemda &amp; Lab UTI.
            </p>
          </div>
          <div className="flex gap-1.5">
            {(["ALL", "INFO", "WARNING", "CRITICAL"] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverity(sev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  severity === sev
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container-lowest text-on-surface-variant"
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase">
                  <th className="py-3.5 px-4 font-bold">Waktu &amp; Node</th>
                  <th className="py-3.5 px-4 font-bold">Aktor</th>
                  <th className="py-3.5 px-4 font-bold">Aksi &amp; Target</th>
                  <th className="py-3.5 px-4 font-bold">Hash SHA-256</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low text-xs">
                {filtered.map((log) => (
                  <tr key={log.id} className="hover:bg-surface-container-low/50">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-on-surface">{log.timestamp}</div>
                      <div className="font-mono text-[11px] text-primary">
                        {log.node}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold">{log.actor}</div>
                      <div className="text-on-surface-variant">{log.role}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-primary">
                        {log.action}
                      </span>
                      <div className="text-on-surface-variant mt-0.5">{log.target}</div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-on-surface-variant">
                      <span className="inline-flex items-center gap-1 bg-surface-container px-2 py-1 rounded">
                        <Terminal className="w-3 h-3" />
                        {log.sha256}
                      </span>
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
