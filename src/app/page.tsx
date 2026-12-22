import type { Metadata } from "next";
import { getSummaries, photoUrl } from "@/boundary";
import { Collection } from "./components/Collection";
import { Lineup } from "./components/Lineup";

const shareImage = photoUrl("40k-darkelves-vehicles", "6", "small");

export const metadata: Metadata = {
  openGraph: {
    url: "https://minis.joe-lloyd.com",
    images: [{ url: shareImage, width: 600, height: 450 }],
  },
  twitter: { images: [shareImage] },
};

export default function Home() {
  const posts = getSummaries();
  return (
    <>
      <header className="hero">
        <h1>Joe’s Painted Models</h1>
        <Lineup posts={posts} />
      </header>
      <Collection posts={posts} />
    </>
  );
}
