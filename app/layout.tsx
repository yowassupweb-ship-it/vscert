import type { Metadata } from "next";
import "./globals.css";
import "../public/certificate.css";

export const metadata: Metadata = {
  title: "Подарочный сертификат · Вокруг света",
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
