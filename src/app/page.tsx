import type { Metadata } from "next";
import { projectById, projects } from "@/boundary";
import { Gallery } from "@/gallery";

export const metadata: Metadata = {
  title: "Joe's Painted Models — Miniature Painting Gallery",
  description:
    "Joe's miniature painting projects — Warhammer 40k, fantasy models, grimdark conversions and more. Browse the gallery and get inspired to paint your own collection.",
  metadataBase: new URL("https://minis.joe-lloyd.com"),
  openGraph: {
    title: "Joe's Painted Models — Miniature Painting Gallery",
    description:
      "Joe's miniature painting projects — Warhammer 40k, fantasy models, grimdark conversions and more. Browse the gallery and get inspired to paint your own collection.",
    url: "https://minis.joe-lloyd.com",
    siteName: "Joe's Painted Models",
    images: [
      {
        url: "https://modelblogbucket.s3.eu-central-1.amazonaws.com/images/40k-darkelves-vehicles/6-small.webp",
        width: 600,
        height: 450,
        alt: "Joe's Painted Models — Miniature Painting Gallery",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Joe's Painted Models — Miniature Painting Gallery",
    description:
      "Joe's miniature painting projects — Warhammer 40k, fantasy models, grimdark conversions and more. Browse the gallery and get inspired to paint your own collection.",
    images: [
      "https://modelblogbucket.s3.eu-central-1.amazonaws.com/images/40k-darkelves-vehicles/6-small.webp",
    ],
  },
};

function feature(id: string, imageName: string) {
  const { preview, photos } = projectById(id);
  const cover = photos.find((photo) => photo.path.endsWith("/" + imageName));
  return { ...preview, cover: cover ?? preview.cover };
}

export default function Home() {
  const slides = [
    feature("opr-havoc-brothers", "20260118_220854"),
    projectById("40k-tyranids-raveners").preview,
    feature("bloodbowl-woodelves", "7"),
    projectById("40k-darkelves-wyches").preview,
  ];
  return <Gallery projects={projects.map((project) => project.preview)} slides={slides} />;
}
