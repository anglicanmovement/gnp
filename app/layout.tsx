import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Good Neighbour Project — Wellington",
  description:
    "Building resilient Wellington communities, one introduction at a time. Get to know the nine households closest to you.",
  metadataBase: new URL("https://goodneighbour.nz"),
  openGraph: {
    title: "The Good Neighbour Project",
    description:
      "Building resilient Wellington communities, one introduction at a time.",
    locale: "en_NZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
