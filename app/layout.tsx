import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Подарочный сертификат · Вокруг света",
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head><link rel="stylesheet" href="/certificate.css" /></head>
      <body>{children}</body>
    </html>
  );
}
