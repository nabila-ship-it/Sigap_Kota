import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIGAP KOTA - Sistem Informasi Geospasial Pengaduan Warga Terpadu",
  description:
    "Platform pengaduan warga terpadu berbasis peta spasial presisi & pelacakan SLA. Pemerintah Daerah Kota Bandar Lampung & Universitas Teknokrat Indonesia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-surface text-on-surface antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
