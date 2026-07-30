import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Papan Kerja Tim",
  description: "Papan kanban sederhana untuk melihat status tugas tim",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-100 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
