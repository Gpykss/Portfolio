import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Godspower John - Developer Portfolio",
  description:
    "Software Developer specializing in elegant, efficient, and user-centric digital experiences. Bridging the gap between design and robust engineering.",
  keywords: [
    "Godspower John",
    "Software Developer",
    "Next.js",
    "Python",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Godspower John" }],
  openGraph: {
    title: "Godspower John - Developer Portfolio",
    description:
      "Software Developer specializing in elegant, efficient, and user-centric digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
