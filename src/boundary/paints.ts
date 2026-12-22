import { z } from "zod";
import type { Paint, PaintGroup, PaintKind } from "../domain/index.ts";
import catalogue from "../data/paints.json" with { type: "json" };

const catalogueSchema = z.record(
  z.string(),
  z.object({
    name: z.string(),
    brand: z.string(),
    range: z.string().optional(),
    color: z.string().regex(/^#[0-9a-f]{6}$/i),
  }),
);

const catalogueEntries = Object.entries(catalogueSchema.parse(catalogue));

function defaultKind(key: string, range: string | undefined): PaintKind {
  if (key.endsWith("-wash")) return "wash";
  if (key.endsWith("-apa")) return "airbrush";
  return range === "Speedpaint" ? "speed" : "brush";
}

const paintsByKey = new Map<string, Paint>(
  catalogueEntries.map(([key, { range, ...paint }]) => [
    key,
    { ...paint, range: range ?? null, kind: defaultKind(key, range) },
  ]),
);

export const allPaints: Paint[] = [...paintsByKey.values()];

export function paintGroup(kind: PaintKind, keys: string[]): PaintGroup {
  const paints = keys.map((key) => {
    const paint = paintsByKey.get(key);
    if (!paint) throw new Error(`Paint "${key}" is missing from paints.json`);
    return { ...paint, kind };
  });
  return { kind, paints };
}
