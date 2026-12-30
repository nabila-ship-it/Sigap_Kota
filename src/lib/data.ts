export type TicketStatus = "Baru" | "Terverifikasi" | "Diproses" | "Selesai";
export type UrgencyLevel = "Darurat Siaga 1" | "Kritis" | "Tinggi" | "Sedang" | "Rendah";

export interface Ticket {
  id: string;
  title: string;
  category: string;
  categoryCode: string;
  opd: string;
  status: TicketStatus;
  urgency: UrgencyLevel;
  location: string;
  kecamatan: string;
  coords: string;
  mapPos: { top: string; left: string };
  reporter: string;
  reporterNik: string;
  createdAt: string;
  slaRemaining: string;
  supporters: number;
  description: string;
  imageBefore: string;
  imageAfter?: string;
  rating?: number;
}

export interface CategoryMaster {
  code: string;
  name: string;
  subLabel: string;
  opd: string;
  opdUnit: string;
  slaReview: string;
  slaExec: string;
  urgency: UrgencyLevel;
  active: boolean;
}

export interface OpdMaster {
  id: string;
  name: string;
  pic: string;
  hotline: string;
  personnel: number;
  slaRate: number;
  activeTickets: number;
  status: "Online" | "Siaga";
}

export interface RbacRole {
  code: string;
  name: string;
  description: string;
  accounts: number;
  badgeColor: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  target: string;
  sha256: string;
  node: string;
  severity: "INFO" | "WARNING" | "CRITICAL";
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "status" | "lapangan" | "pengumuman";
  read: boolean;
  ticketId?: string;
}

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: "TKT-2026-0891",
    title: "Aspal Amblas di Simpang Kedaton",
    category: "Jalan Rusak",
    categoryCode: "INFRA-JLN-01",
    opd: "Dinas PUPR (Bina Marga)",
    status: "Diproses",
    urgency: "Kritis",
    location: "Jl. Teuku Umar KM 4.2, Kedaton",
    kecamatan: "Kedaton",
    coords: "-5.3789, 105.2512",
    mapPos: { top: "48%", left: "45%" },
    reporter: "Budi Santoso",
    reporterNik: "187101140592****",
    createdAt: "2 jam yang lalu",
    slaRemaining: "18 Jam Tersisa",
    supporters: 14,
    description:
      "Aspal amblas sedalam ~15cm dan lebar 1m di lajur kiri setelah perempatan lampu merah Kedaton. Membahayakan pengendara motor saat hujan.",
    imageBefore:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBT0k5KMaAtNjKLtHt9_Pdp8c7c1byaH5dJ6-nOAz81DqRclPMrtNwBposzZhW5XfEBPuVCQs6owl5N05AlxC5MOxxCBMGZB_2FA-pp4ddoeKUKzYU65h-vRQm3ZLYsshnYW0dVqXFVXeD7yC8-gYaeJmpJjCO9oDUs3bhoi9wng0wXbdB3CegMSWgRN6EvABKlTaDKFD8AQdRWhllgnIS7EZiYEH5WV6xvAu7eznBc",
  },
  {
    id: "TKT-2026-0881",
    title: "Normalisasi Saluran Drainase Tersumbat Sampah Kayu",
    category: "Drainase / Banjir",
    categoryCode: "LHK-SMPH-04",
    opd: "Dinas Lingkungan Hidup (DLH)",
    status: "Selesai",
    urgency: "Tinggi",
    location: "Gang Cendana, Labuhan Ratu",
    kecamatan: "Labuhan Ratu",
    coords: "-5.3812, 105.2580",
    mapPos: { top: "35%", left: "28%" },
    reporter: "Budi Santoso",
    reporterNik: "187101140592****",
    createdAt: "2 jam yang lalu",
    slaRemaining: "Tuntas (42 Mnt)",
    supporters: 22,
    description:
      "Luapan air parit saat hujan deras di Gang Cendana teratasi setelah tim DLH dan PUPR mengangkat endapan sedimentasi dan batang kayu tumbang.",
    imageBefore:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5HtlyLSVVP4Ee7ob97rCWK2q3USLF6Xq2TWGJf0jCveFAY_7zx9wYfe56-UjHBHCUext01KPRVZg5j57i0mDSG35vzv7rFcp6TBx3hWM_SPnHuOR0aNlO9zl1tQx9LS2sbcmwSpsA5U1iM72Ip_zuc1ocID8t4e9HzmKfC0HiI_KZe5F6LfXt-KgyKbvtsVYP7SlL6Q3lCNEYEz5tkohdySFISKz86k3UMBMoNEYS",
    imageAfter:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbGPBp7JWuljP4gOqbe1SVCTTJ-PEPNGPIy3dtdVh4a1YPGpXAv2EBkmz7ZzBVnc6uf8lc1xg6rzwUuFm_nya0jpuwZYJ_h8vr_vtA4h-c23LM2FkWmJsYun0kBSc_BKGfmuPeoN9evMzUM_ybjaJlhiPhmApoTyIbGRfzOqG4Bo4vap0c5zkQDOuUHHpWqQI7bzhuvoqgvLTOMYhLio_Z7p8iuCsuYE_ODTdk8UHI",
    rating: 5,
  },
  {
    id: "TKT-2026-0888",
    title: "5 Titik Lampu Jalan (PJU) Padam Beruntun",
    category: "PJU Padam",
    categoryCode: "PJU-ELEC-03",
    opd: "Dinas Perhubungan",
    status: "Diproses",
    urgency: "Sedang",
    location: "Jl. Raden Intan No. 88-104",
    kecamatan: "Tanjung Karang Pusat",
    coords: "-5.4192, 105.2588",
    mapPos: { top: "62%", left: "64%" },
    reporter: "Rina Kartika",
    reporterNik: "187105220390****",
    createdAt: "5 jam yang lalu",
    slaRemaining: "6 Jam Tersisa",
    supporters: 19,
    description:
      "Lampu penerangan mati total di sepanjang Jl. Raden Intan jalur lambat sehingga rawan kecelakaan di malam hari.",
    imageBefore:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDE1MKZdUDKiy5rch1ZJNIMHTbP4NKHRVYSehyo-VP6He61ORK67RnW4GxOuMwS3m__4WzwqGs19jnIaZ2oFmvIyRgayVaQwxvlRbGsPD4cf94Mze5u41twx5V1k0-QPXU9wZmjSiiGSI2pzbA-GJKUWVULlQahuIOXHuw0zUjhBfi8WAxGrpun8NDupZCwDrmNszOmpMd2U3g1FJO11xsqpe1DtN4IjuVmAP3E4eQr",
  },
  {
    id: "TKT-2026-0912",
    title: "Tumpukan Sampah Liar di Bahu Jalan",
    category: "Sampah & Kebersihan",
    categoryCode: "LHK-SMPH-04",
    opd: "Dinas Lingkungan Hidup (DLH)",
    status: "Baru",
    urgency: "Tinggi",
    location: "Jl. ZA. Pagar Alam (Depan Kampus UTI)",
    kecamatan: "Kedaton",
    coords: "-5.3821, 105.2577",
    mapPos: { top: "28%", left: "72%" },
    reporter: "Budi Santoso",
    reporterNik: "187101140592****",
    createdAt: "25 menit yang lalu",
    slaRemaining: "23 Jam Tersisa",
    supporters: 7,
    description:
      "Tumpukan sampah rumah tangga di bahu jalan menimbulkan bau menyengat dan mengganggu pengguna trotoar.",
    imageBefore:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB5HtlyLSVVP4Ee7ob97rCWK2q3USLF6Xq2TWGJf0jCveFAY_7zx9wYfe56-UjHBHCUext01KPRVZg5j57i0mDSG35vzv7rFcp6TBx3hWM_SPnHuOR0aNlO9zl1tQx9LS2sbcmwSpsA5U1iM72Ip_zuc1ocID8t4e9HzmKfC0HiI_KZe5F6LfXt-KgyKbvtsVYP7SlL6Q3lCNEYEz5tkohdySFISKz86k3UMBMoNEYS",
  },
  {
    id: "TKT-2026-0925",
    title: "Pohon Trembesi Miring Rawan Roboh",
    category: "Jalan Rusak",
    categoryCode: "BENCANA-EV-02",
    opd: "BPBD Kota & DLH",
    status: "Terverifikasi",
    urgency: "Darurat Siaga 1",
    location: "Jl. Jenderal Sudirman, Pahoman",
    kecamatan: "Enggal",
    coords: "-5.4255, 105.2651",
    mapPos: { top: "74%", left: "36%" },
    reporter: "Ahmad Fauzi",
    reporterNik: "187102090188****",
    createdAt: "45 menit yang lalu",
    slaRemaining: "5 Jam Tersisa",
    supporters: 31,
    description:
      "Pohon besar miring ke arah kabel listrik utama setelah angin kencang tadi malam. Memerlukan pemangkasan darurat.",
    imageBefore:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACTWmWlQrvxe4S8FBZPdc9hTqgUvdg8EmRfxzFVIKBnY3VvzFfGEaz77Z-n3zY-0GxfNKr8EJz1__klQq7EZV6nu1SYl6o_kz4ECbpdbi73DAJ6gt8W888-4Twie-5g4hZfGbBtOdERz6TqL48k3gU02YuKuzI0evbWxJN2liXGZHb2HrsZ7CKkPmrA_LhT4Q8ZWTrNnWQ5PheuyXApGHy9y-cwj3Of7Xi5Pk4bKc9",
  },
];

export const MASTER_CATEGORIES: CategoryMaster[] = [
  {
    code: "INFRA-JLN-01",
    name: "Jalan Amblas & Berlubang Dalam",
    subLabel: "Aspal, Box Culvert & Median",
    opd: "Dinas PUPR",
    opdUnit: "Bidang Bina Marga",
    slaReview: "30 Mnt",
    slaExec: "24 Jam",
    urgency: "Kritis",
    active: true,
  },
  {
    code: "PJU-ELEC-03",
    name: "Penerangan Jalan Umum (PJU) Padam",
    subLabel: "Tiang, Trafo & Jaringan Kabel",
    opd: "Dinas Perhubungan",
    opdUnit: "Bidang Sarana Prasarana",
    slaReview: "60 Mnt",
    slaExec: "48 Jam",
    urgency: "Sedang",
    active: true,
  },
  {
    code: "LHK-SMPH-04",
    name: "Sampah Liar & Saluran Tersumbat",
    subLabel: "TPS Ilegal, Drainase RT/RW",
    opd: "Dinas Lingkungan Hidup",
    opdUnit: "Bidang Pengelolaan Sampah",
    slaReview: "45 Mnt",
    slaExec: "24 Jam",
    urgency: "Tinggi",
    active: true,
  },
  {
    code: "BENCANA-EV-02",
    name: "Pohon Tumbang Rawan Roboh",
    subLabel: "Bahaya Jalur Utama & Kabel Listrik",
    opd: "BPBD Kota & DLH",
    opdUnit: "Tim Reaksi Cepat (TRC)",
    slaReview: "15 Mnt",
    slaExec: "6 Jam",
    urgency: "Darurat Siaga 1",
    active: true,
  },
  {
    code: "TRANTIB-PKL-08",
    name: "Penertiban PKL & Fasilitas Umum",
    subLabel: "Okupasi Trotoar & Ruang Publik",
    opd: "Satpol PP",
    opdUnit: "Bidang Ketertiban Umum",
    slaReview: "120 Mnt",
    slaExec: "72 Jam",
    urgency: "Sedang",
    active: true,
  },
];

export const MASTER_OPDS: OpdMaster[] = [
  {
    id: "OPD-01",
    name: "Dinas PUPR",
    pic: "Ir. Bambang Hermanto, M.T.",
    hotline: "(0721) 781-992",
    personnel: 28,
    slaRate: 94,
    activeTickets: 11,
    status: "Online",
  },
  {
    id: "OPD-02",
    name: "Dinas Lingkungan Hidup",
    pic: "Dra. Sri Wahyuni, M.Si.",
    hotline: "(0721) 782-411",
    personnel: 34,
    slaRate: 88,
    activeTickets: 8,
    status: "Online",
  },
  {
    id: "OPD-03",
    name: "Dinas Perhubungan",
    pic: "Hendra Saputra, S.E.",
    hotline: "(0721) 780-104",
    personnel: 18,
    slaRate: 91,
    activeTickets: 5,
    status: "Online",
  },
  {
    id: "OPD-04",
    name: "Satpol PP Kota",
    pic: "Mayor (Pol) Ridwan Fauzi",
    hotline: "(0721) 783-550",
    personnel: 22,
    slaRate: 96,
    activeTickets: 3,
    status: "Siaga",
  },
  {
    id: "OPD-05",
    name: "BPBD Kota Bandar Lampung",
    pic: "Drs. Wahyu Pratama",
    hotline: "(0721) 112",
    personnel: 32,
    slaRate: 98,
    activeTickets: 4,
    status: "Siaga",
  },
];

export const RBAC_ROLES: RbacRole[] = [
  {
    code: "SA",
    name: "Super Administrator Kota",
    description: "Akses Penuh: Konfigurasi SLA, Override Tiket, Manajemen Akun",
    accounts: 12,
    badgeColor: "bg-primary text-on-primary",
  },
  {
    code: "CC",
    name: "Operator Command Center",
    description: "Telaah Awal Laporan, Verifikasi KTP Warga, Disposisi Langsung",
    accounts: 38,
    badgeColor: "bg-secondary text-on-secondary",
  },
  {
    code: "OP",
    name: "Admin Dinas / Disposisi OPD",
    description: "Penerima Disposisi, Penugasan Mandor & Validasi Bukti Pekerjaan",
    accounts: 22,
    badgeColor: "bg-tertiary text-on-tertiary",
  },
  {
    code: "TG",
    name: "Satgas / Petugas Lapangan",
    description: "Aplikasi Mobile: Pelaporan On-Site, Unggah Foto Sebelum & Sesudah",
    accounts: 84,
    badgeColor: "bg-[#15803D] text-white",
  },
];

export const AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "LOG-9941",
    timestamp: "30 Des 2026, 09:14:22 WIB",
    actor: "Rian Hidayat, S.STP",
    role: "Super Admin",
    action: "UPDATE_SLA_MATRIX",
    target: "BENCANA-EV-02 (12 Jam -> 6 Jam)",
    sha256: "8f4e2a91c7b0...44d9e1a",
    node: "NODE-UTI-LAB-01",
    severity: "WARNING",
  },
  {
    id: "LOG-9940",
    timestamp: "30 Des 2026, 08:42:10 WIB",
    actor: "Siti Rahmawati, S.Kom",
    role: "Operator CC",
    action: "DISPOSISI_TIKET",
    target: "#TKT-2026-0891 -> Dinas PUPR",
    sha256: "3a91c04f8b22...90f1c8b",
    node: "NODE-PEMDA-CC-02",
    severity: "INFO",
  },
  {
    id: "LOG-9939",
    timestamp: "30 Des 2026, 07:55:03 WIB",
    actor: "SYSTEM_WORM_GUARD",
    role: "Automated",
    action: "DUKCAPIL_NIK_SYNC",
    target: "Sinkronisasi 1.240 NIK Warga",
    sha256: "e12b77d0a441...77c3b09",
    node: "NODE-KEMENDAGRI-GW",
    severity: "INFO",
  },
  {
    id: "LOG-9938",
    timestamp: "29 Des 2026, 22:18:45 WIB",
    actor: "AUTH_SHIELD",
    role: "Security",
    action: "BLOCKED_UNAUTHORIZED_ADMIN",
    target: "IP 103.144.xx.xx -> /admin/master-data",
    sha256: "9d04f11e2c8a...11a5d4e",
    node: "NODE-WAF-EDGE",
    severity: "CRITICAL",
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "NOTIF-1",
    title: "Laporan #TKT-2026-0891 Sedang Diproses",
    message:
      "Tim Bina Marga Dinas PUPR telah menerima disposisi dan sedang menuju lokasi Simpang Kedaton.",
    time: "15 menit yang lalu",
    type: "lapangan",
    read: false,
    ticketId: "TKT-2026-0891",
  },
  {
    id: "NOTIF-2",
    title: "Laporan #TKT-2026-0881 Tuntas Diselesaikan",
    message:
      "Saluran drainase Gang Cendana telah dinormalisasi. Silakan berikan rating kepuasan layanan Anda.",
    time: "2 jam yang lalu",
    type: "status",
    read: false,
    ticketId: "TKT-2026-0881",
  },
  {
    id: "NOTIF-3",
    title: "Peringatan Cuaca Ekstrem & Siaga 1",
    message:
      "BMKG & BPBD Kota Bandar Lampung mengimbau warga mewaspadai hujan lebat dan angin kencang malam ini.",
    time: "5 jam yang lalu",
    type: "pengumuman",
    read: true,
  },
];
