import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Toko Pak Aji",
  description:
    "Toko Pak Aji melayani servis radio, mic, sound system, dan kebutuhan kelistrikan dengan pengerjaan yang rapi dan terpercaya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
