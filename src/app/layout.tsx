import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "./globals.css";
import React from "react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://minis.joe-lloyd.com"),
  title: {
    default: "Joe's Painted Models — Miniature Painting Gallery",
    template: "%s | Joe's Painted Models",
  },
  description:
    "Joe's miniature painting projects — Warhammer 40k, fantasy models, grimdark conversions and more. Browse the gallery and get inspired to paint your own collection.",
  openGraph: {
    siteName: "Joe's Painted Models",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
