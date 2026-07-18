import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Öğrenci Bilgi Sistemi - Özet Not Durumu",
  description: "Yerel çalışan öğrenci not listesi arayüzü",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
