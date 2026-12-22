import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  ARMIES,
  PRIMER_BASES,
  splitBody,
  type PaintGroup,
  type Photo,
  type PostBody,
  type PostSummary,
  type PrimerBase,
  type Video,
} from "../domain/index.ts";
import { photoBase, photoUrl, videoUrl } from "./media.ts";
import { paintGroup } from "./paints.ts";

const contentDirectory = path.join(process.cwd(), "src/content");

const size = z.number().positive();
const paintKeys = z.array(z.string()).default([]);

const frontmatterSchema = z.object({
  title: z.string(),
  name: z.string(),
  army: z.enum(ARMIES.map((army) => army.id)),
  description: z.string(),
  date: z
    .string()
    .refine((date) => !Number.isNaN(Date.parse(`1 ${date} UTC`)), {
      message: 'must be a month and year, such as "January 2026"',
    }),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().optional(),
  imageNames: z
    .array(z.object({ name: z.string(), width: size, height: size }))
    .min(1),
  videoNames: z
    .array(
      z.object({
        name: z.string(),
        poster: z.string(),
        width: size,
        height: size,
      }),
    )
    .default([]),
  primer: z.enum(PRIMER_BASES).default("black"),
  airbrushPaints: paintKeys,
  brushPaints: paintKeys,
  speedPaints: paintKeys,
  washes: paintKeys,
});

export interface Post extends PostSummary {
  date: string;
  publishedAt: number;
  photos: Photo[];
  videos: Video[];
  paints: PaintGroup[];
  primer: PrimerBase;
  body: PostBody;
}

export function getPost(slug: string): Post {
  const file = path.join(contentDirectory, `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`${slug}.mdx: ${z.prettifyError(parsed.error)}`);
  }
  const meta = parsed.data;
  const photos = meta.imageNames.map((image) => ({
    ...image,
    src: photoBase(slug, image.name),
    full: photoUrl(slug, image.name, "extraLarge"),
  }));
  const cover = photos.find((photo) => photo.name === meta.coverImage);
  const [firstPhoto] = photos;

  return {
    slug,
    name: meta.name,
    title: meta.title,
    army: meta.army,
    maker: meta.description,
    tags: meta.tags,
    date: meta.date,
    publishedAt: Date.parse(`1 ${meta.date} UTC`),
    cover: cover ?? firstPhoto,
    photos,
    videos: meta.videoNames.map(({ poster, ...video }) => ({
      ...video,
      source: videoUrl(slug, `${video.name}.webm`),
      poster: videoUrl(slug, poster),
    })),
    paints: [
      paintGroup("airbrush", meta.airbrushPaints),
      paintGroup("brush", meta.brushPaints),
      paintGroup("speed", meta.speedPaints),
      paintGroup("wash", meta.washes),
    ].filter((group) => group.paints.length > 0),
    primer: meta.primer,
    body: splitBody(content),
  };
}

export function getSlugs(): string[] {
  return fs
    .readdirSync(contentDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => path.basename(file, ".mdx"));
}

export function getSummaries(): PostSummary[] {
  return getSlugs()
    .map(getPost)
    .sort(
      (a, b) => b.publishedAt - a.publishedAt || a.name.localeCompare(b.name),
    )
    .map(({ slug, name, title, army, maker, tags, cover }) => ({
      slug,
      name,
      title,
      army,
      maker,
      tags,
      cover,
    }));
}
