import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIRVAA — Your Health Records, Organized",
  description:
    "NIRVAA is a secure digital health vault. Store prescriptions, lab reports, medical bills, and more — organized and accessible anytime, from anywhere.",
  keywords: [
    "health records",
    "medical documents",
    "digital health vault",
    "prescription storage",
    "lab reports",
    "medical records organizer",
  ],
  openGraph: {
    title: "NIRVAA — Your Health Records, Organized",
    description:
      "Securely store and organize every medical record in one place. Accessible anytime, from anywhere.",
    siteName: "NIRVAA",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NIRVAA — Your Health Records, Organized",
    description:
      "Securely store and organize every medical record in one place.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-surface text-neutral-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
