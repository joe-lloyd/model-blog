import { readdirSync } from "node:fs";
import { join, basename } from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { gameFor, type Photo, type Preview, type Video } from "@/domain";
import catalogue from "@/data/paints.json";

const origin =
  process.env.NEXT_PUBLIC_AWS_S3_BUCKET || "https://modelblogbucket.s3.eu-central-1.amazonaws.com";
const directory = join(process.cwd(), "src/content");
const keys = z.array(z.string()).default([]);
const schema = z.object({
  title: z.string(),
  date: z.string(),
  description: z.string(),
  tags: keys,
  coverImage: z.string(),
  imageNames: z.array(
    z.object({
      name: z.string(),
      width: z.number().positive(),
      height: z.number().positive(),
    }),
  ),
  videoNames: z.array(z.object({ name: z.string() })).default([]),
  airbrushPaints: keys,
  brushPaints: keys,
  speedPaints: keys,
  washes: keys,
});

const paints = new Map(Object.entries(catalogue));

function group(method: string, ids: string[]) {
  return {
    method,
    paints: ids.map((id) => {
      const paint = paints.get(id);
      if (!paint) throw new Error(`Unknown paint ${id}`);
      return paint;
    }),
  };
}

function readProject(file: string) {
  const id = basename(file, ".mdx");
  const { data, content } = matter.read(join(directory, file));
  const meta = schema.parse(data);
  const { title, date, tags, description, coverImage } = meta;
  const photos = meta.imageNames.map<Photo>(({ name, width, height }) => ({
    kind: "photo",
    width,
    height,
    path: `${origin}/images/${id}/${name}`,
  }));
  const cover = photos[meta.imageNames.findIndex((image) => image.name === coverImage)];
  if (!cover) throw new Error(`Missing cover in ${file}`);
  const videos = meta.videoNames.map<Video>(({ name }) => ({
    kind: "video",
    path: `${origin}/videos/${id}/${name}`,
  }));
  const palette = [
    group("Airbrush", meta.airbrushPaints),
    group("Brush", meta.brushPaints),
    group("Speed paints", meta.speedPaints),
    group("Washes", meta.washes),
  ].filter((section) => section.paints.length);
  const name = title
    .replace(/^(Grim Dark Future |One Page Rules |BloodBowl )/, "")
    .replace(/( Team| Blood Bowl Team| \(Heroes Infinite\))$/, "");
  const preview: Preview = {
    id,
    title,
    name,
    game: gameFor(id),
    date,
    tags,
    cover,
    count: photos.length,
  };
  return { preview, description, content, photos, videos, palette };
}

const picks = ["40k-tyranids-lictor", "bloodbowl-tombkings", "40k-orcs-warboss", "40k-darkelves-archon"];

function rank(id: string) {
  const index = picks.indexOf(id);
  return index < 0 ? picks.length : index;
}

export const projects = readdirSync(directory)
  .filter((file) => file.endsWith(".mdx"))
  .map(readProject)
  .sort(
    ({ preview: a }, { preview: b }) => rank(a.id) - rank(b.id) || Date.parse(b.date) - Date.parse(a.date),
  );

export function projectById(id: string) {
  const project = projects.find((item) => item.preview.id === id);
  if (!project) throw new Error(`Unknown project ${id}`);
  return project;
}
