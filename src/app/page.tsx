import type { Metadata } from "next";
import { getSummaries, photoUrl } from "@/boundary";
import { Collection } from "./components/Collection";
import { Lineup } from "./components/Lineup";

const TITLE = "Joe's Painted Models — Miniature Painting Gallery";

const shareImage = photoUrl("40k-darkelves-vehicles", "6", "small");

export const metadata: Metadata = {
  openGraph: {
    url: "https://minis.joe-lloyd.com",
    siteName: "Joe's Painted Models",
    type: "website",
    images: [{ url: shareImage, width: 600, height: 450, alt: TITLE }],
  },
  twitter: { images: [shareImage] },
};

export default function Home() {
  const posts = getSummaries();
  return (
    <Collection
      posts={posts}
      hero={
        <header className="hero">
          <h1>Joe’s Painted Models</h1>
          <Lineup posts={posts} />
        </header>
      }
    />
  );
}
