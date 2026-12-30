import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "./ui/footer/Footer";
import { Suspense } from "react";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gran Plan — Agenda de eventos de Gran Canaria",
    template: "%s | Gran Plan",
  },
  description:
    "Asómate a lo que pasa en la isla. Música, arte, tradición y actividades en Gran Canaria.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Gran Plan",
    title: "Gran Plan — Agenda de eventos de Gran Canaria",
    description:
      "Asómate a lo que pasa en la isla. Música, arte, tradición y actividades en Gran Canaria.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gran Plan — Agenda cultural y de ocio de Gran Canaria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gran Plan — Agenda de eventos de Gran Canaria",
    description:
      "Asómate a lo que pasa en la isla. Música, arte, tradición y actividades en Gran Canaria.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body>
        {children}
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
