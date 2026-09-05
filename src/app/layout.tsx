import type { Metadata } from "next";
import { Nunito, Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portal Ulasan Pengalaman Magang Mahasiswa | JTI Polinema",
  description:
    "Sistem Pengumpulan Ulasan Pengalaman Magang Mahasiswa Jurusan Teknologi Informasi Politeknik Negeri Malang untuk Dataset Analisis Sentimen.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${nunito.variable} ${atkinson.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F172A] font-body selection:bg-[#3B82F6] selection:text-white">
        {children}
      </body>
    </html>
  );
}
