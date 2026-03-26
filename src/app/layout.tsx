import type { Metadata } from "next";
import { DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono",
});

const SITE_URL = "https://getalbet.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ALBET — Capacitación AI + Automatizaciones",
  description:
    "Te enseño a usar inteligencia artificial para tu trabajo. Sesiones personalizadas donde te configuro AI, te enseño a usarla, y te vas sabiendo resolver tus problemas sin mí.",
  keywords: [
    "capacitación AI",
    "inteligencia artificial",
    "automatizaciones",
    "ChatGPT",
    "Claude Code",
    "productividad",
    "Argentina",
  ],
  authors: [{ name: "ALBET" }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "ALBET",
    title: "ALBET — Capacitación AI + Automatizaciones",
    description:
      "Te enseño a usar inteligencia artificial para tu trabajo. Sesiones personalizadas de setup + capacitación.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ALBET — Capacitación AI + Automatizaciones",
    description:
      "Te enseño a usar inteligencia artificial para tu trabajo. Sesiones personalizadas de setup + capacitación.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${dmSans.className} ${spaceMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
