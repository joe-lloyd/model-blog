import { Children, type ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { allPaints } from "@/boundary";
import { isPrimingStep, paintsInStep, type Paint, type PaintGroup } from "@/domain";
import { Swatch } from "./Swatch";

function plainText(children: ReactNode): string {
  return Children.toArray(children)
    .filter((child) => typeof child === "string")
    .join(" ");
}

function stepSwatches(text: string, paints: Paint[]): ReactNode {
  const matches = paintsInStep(text, paints);
  if (matches.length === 0 && isPrimingStep(text)) return <Swatch paint={null} />;
  return matches.map((paint) => <Swatch key={paint.name} paint={paint} />);
}

interface RecipeProps {
  source: string;
  groups: PaintGroup[];
}

export function Recipe({ source, groups }: RecipeProps) {
  const paints = [...groups.flatMap((group) => group.paints), ...allPaints];
  return (
    <section className="recipe">
      <MDXRemote
        source={source}
        components={{
          p: ({ children }) => <h2 className="heading mb-8">{children}</h2>,
          ol: ({ children }) => <ol className="recipe-steps">{children}</ol>,
          li: ({ children }) => (
            <li>
              <span className="recipe-swatches">
                {stepSwatches(plainText(children), paints)}
              </span>
              <span>{children}</span>
            </li>
          ),
        }}
      />
    </section>
  );
}
