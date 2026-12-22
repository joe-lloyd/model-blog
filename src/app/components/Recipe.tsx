import { Children, type ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { allPaints } from "@/boundary";
import { paintsInStep, type PaintGroup } from "@/domain";
import { PaintBottle } from "./PaintBottle";

function plainText(children: ReactNode): string {
  return Children.toArray(children)
    .filter((child) => typeof child === "string")
    .join(" ");
}

interface RecipeProps {
  source: string;
  groups: PaintGroup[];
}

export function Recipe({ source, groups }: RecipeProps) {
  const paints = [...groups.flatMap((group) => group.paints), ...allPaints];
  return (
    <section>
      <MDXRemote
        source={source}
        components={{
          p: ({ children }) => <h2 className="heading mb-6">{children}</h2>,
          ol: ({ children }) => <ol className="recipe-steps">{children}</ol>,
          li: ({ children }) => (
            <li>
              <span className="recipe-bottles">
                {paintsInStep(plainText(children), paints).map((paint) => (
                  <PaintBottle key={paint.name} paint={paint} size="small" />
                ))}
              </span>
              <span>{children}</span>
            </li>
          ),
        }}
      />
    </section>
  );
}
