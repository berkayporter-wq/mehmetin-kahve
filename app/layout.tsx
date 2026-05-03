import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mehmet'in Kahve Dükkanı | Specialty Coffee – Kadıköy Moda",
  description:
    "Kadıköy Moda'da specialty coffee deneyimi. Single origin çekirdekler, V60, Chemex, espresso ve el demlemesi. Barista atölyeleri, hafta sonu brunch. Her gün 08:00–22:00.",
  openGraph: {
    title: "Mehmet'in Kahve Dükkanı",
    description:
      "Kadıköy Moda'da specialty coffee. Single origin çekirdekler, el demlemesi, barista atölyeleri.",
    type: "website",
    locale: "tr_TR",
    siteName: "Mehmet'in Kahve Dükkanı",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehmet'in Kahve Dükkanı",
    description: "Kadıköy Moda'da specialty coffee. Her gün 08:00–22:00.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={inter.variable}>
      <body className="antialiased bg-[#F5F0E8] text-[#3E2723]">
        {children}
      </body>
    </html>
  );
}
