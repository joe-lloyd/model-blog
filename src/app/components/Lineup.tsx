import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/domain";
import { FIGURES, type Figure } from "./figures";

const REFLECTED_HEIGHT = 1.5;

const FIGURE_LAYERS = ["figure-resting", "figure-lit"];

type FigureStyle = CSSProperties &
  Record<"--x" | "--floor" | "--scale" | "--ratio", number>;

function figureStyle(figure: Figure): FigureStyle {
  return {
    "--x": figure.x,
    "--floor": figure.floor,
    "--scale": figure.scale,
    "--ratio": figure.width / figure.height,
  };
}

export function Lineup({ posts }: { posts: PostSummary[] }) {
  const names = new Map(posts.map((post) => [post.slug, post.name]));
  return (
    <nav aria-label="Featured models" className="lineup">
      <div className="lineup-shelf">
        {FIGURES.map((figure) => (
          <Link
            key={figure.slug}
            href={`/post/${figure.slug}`}
            className="figure"
            style={figureStyle(figure)}
          >
            {FIGURE_LAYERS.map((layer) => (
              <Image
                key={layer}
                src={`/images/lineup/${figure.image}.webp`}
                alt=""
                width={figure.width}
                height={Math.round(figure.height * REFLECTED_HEIGHT)}
                loading="eager"
                sizes="(max-width: 640px) 60vw, 25vw"
                className={`figure-place figure-image ${layer}`}
              />
            ))}
            <span
              className="figure-place figure-hit"
              style={{ clipPath: `polygon(${figure.hit})` }}
            />
            <span className="figure-name">{names.get(figure.slug)}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
