import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Madeea.io | Invisible AI systems for operations",
  description:
    "Madeea builds custom AI infrastructure that quietly improves inventory, production, logistics, and distribution—designed, deployed, and supported as a long-term partner.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Madeea.io | Invisible AI systems for operations",
    description:
      "Custom AI infrastructure that quietly improves inventory, production, logistics, and distribution.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
