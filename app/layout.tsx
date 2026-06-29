import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scently – Porównywarka cen perfum",
  description: "Porównuj ceny perfum, sprawdzaj najtańsze oferty i cenę za 1 ml.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}