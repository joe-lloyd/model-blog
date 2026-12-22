import { z } from "zod";
import type { Backdrop } from "../domain/index.ts";
import backdrops from "../data/backdrops.json" with { type: "json" };

const edge = z.array(z.string().regex(/^#[0-9a-f]{6}$/)).min(2);
const backdropsSchema = z.record(
  z.string(),
  z.object({ left: edge, right: edge }),
);

const backdropsBySlug = new Map<string, Backdrop>(
  Object.entries(backdropsSchema.parse(backdrops)),
);

export function getBackdrop(slug: string): Backdrop | null {
  return backdropsBySlug.get(slug) ?? null;
}
