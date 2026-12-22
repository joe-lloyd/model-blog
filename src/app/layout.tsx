import type { Metadata, Viewport } from "next";
import { Grenze, Grenze_Gotisch } from "next/font/google";
import type { ReactNode } from "react";
import { preconnect } from "react-dom";
import { mediaOrigin } from "@/boundary";
import "./globals.css";

const title = "Joe's Painted Models — Miniature Painting Gallery";
const description =
  "Joe's miniature painting projects — Warhammer 40k, fantasy models, grimdark conversions and more. Browse the gallery and get inspired to paint your own collection.";

export const metadata: Metadata = {
  metadataBase: new URL("https://minis.joe-lloyd.com"),
  title: { default: title, template: "%s | Joe's Painted Models" },
  description,
  openGraph: {
    title,
    description,
    siteName: "Joe's Painted Models",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0a0b12",
};

const display = Grenze_Gotisch({
  variable: "--font-display",
  subsets: ["latin"],
});

const text = Grenze({
  variable: "--font-text",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  preconnect(mediaOrigin);
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
