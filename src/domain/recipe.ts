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
