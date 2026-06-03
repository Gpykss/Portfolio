import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Godspower John Okon — Trader × Tech Builder",
  description:
    "Software Developer and Systematic Trader specializing in high-performance web applications and Python automation. Building systems where logic meets finance.",
  keywords: [
    "Godspower John Okon",
    "Software Developer",
    "Systematic Trader",
    "Next.js",
    "Python",
    "Fintech",
    "Web Development",
  ],
  authors: [{ name: "Godspower John Okon" }],
  openGraph: {
    title: "Godspower John Okon — Trader × Tech Builder",
    description:
      "Software Developer and Systematic Trader specializing in high-performance web applications and Python automation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        {/* Subtle noise texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />
        {children}

        {/*
          ── Tawk.to Live Chat Widget ──────────────────────────
          Replace the placeholder below with your actual
          Tawk.to script. Get it from: tawk.to → Administration
          → Chat Widget → Get Code.
          ─────────────────────────────────────────────────────
        */}
        {/* TAWK_TO_SCRIPT_PLACEHOLDER */}
      </body>
    </html>
  );
}
