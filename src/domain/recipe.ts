export type PaintKind = "airbrush" | "brush" | "speed" | "wash";

export interface Paint {
  name: string;
  brand: string;
  range: string | null;
  color: string;
  kind: PaintKind;
}

export interface PaintGroup {
  kind: PaintKind;
  paints: Paint[];
}

export const PRIMER_BASES = ["black", "dark-grey"] as const;

export type PrimerBase = (typeof PRIMER_BASES)[number];

export interface Primer {
  name: string;
  color: string;
}

export interface PostBody {
  story: string;
  recipe: string | null;
}

const RECIPE_BLOCK = /<RecipeBlock>([\s\S]*?)<\/RecipeBlock>/;

export function splitBody(source: string): PostBody {
  const recipe = RECIPE_BLOCK.exec(source)?.[1]?.trim();
  return {
    story: source.replace(RECIPE_BLOCK, "").trim(),
    recipe: recipe || null,
  };
}

export function paintsInStep(step: string, paints: Paint[]): Paint[] {
  const text = step.toLowerCase();
  const seen = new Set<string>();
  return paints
    .map((paint) => ({ paint, at: text.indexOf(paint.name.toLowerCase()) }))
    .filter(({ paint, at }) => {
      const isMatch =
        at >= 0 && paint.name.includes(" ") && !seen.has(paint.name);
      if (isMatch) seen.add(paint.name);
      return isMatch;
    })
    .sort((a, b) => a.at - b.at)
    .map(({ paint }) => paint);
}

export function labelLines(name: string): string[] {
  const words = name.split(" ");
  const splits = words.map((_, end) => [
    words.slice(0, end).join(" "),
    words.slice(end).join(" "),
  ]);
  const longest = (lines: string[]) =>
    Math.max(...lines.map((line) => line.length));
  return splits
    .reduce((best, split) => (longest(split) < longest(best) ? split : best))
    .filter(Boolean);
}

const WHITE_PRIMER: Primer = { name: "White", color: "#F4F4F1" };

const BASE_PRIMERS: Record<PrimerBase, Primer> = {
  black: { name: "Black", color: "#1C1C1E" },
  "dark-grey": { name: "Dark Grey", color: "#4A4D52" },
};

export function primersInStep(step: string, base: PrimerBase): Primer[] {
  const isZenithPrime = /\bzenith(al)?\b.*\bprim(e|ed|er|ing)\b/i.test(step);
  return isZenithPrime ? [BASE_PRIMERS[base], WHITE_PRIMER] : [];
}
