import { Children, type ReactNode } from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { allPaints } from "@/boundary";
import {
  paintsInStep,
  primersInStep,
  type PaintGroup,
  type PrimerBase,
} from "@/domain";
import { PaintBottle, PrimerCan } from "./Vessel";

function plainText(children: ReactNode): string {
  return Children.toArray(children)
    .filter((child) => typeof child === "string")
    .join(" ");
}

interface RecipeProps {
  source: string;
  groups: PaintGroup[];
  primer: PrimerBase;
}

export function Recipe({ source, groups, primer }: RecipeProps) {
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
              <span className="recipe-vessels">
                {primersInStep(plainText(children), primer).map((can) => (
                  <PrimerCan key={can.name} primer={can} />
                ))}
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
