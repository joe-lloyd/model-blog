import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/domain";
import { FIGURES, type Figure } from "./figures";

type FigureStyle = CSSProperties &
  Record<"--x" | "--floor" | "--scale" | "--ratio" | "--from-centre", number>;

function figureStyle(figure: Figure): FigureStyle {
  return {
    "--x": figure.x,
    "--floor": figure.floor,
    "--scale": figure.scale,
    "--ratio": figure.width / figure.height,
    "--from-centre": Math.abs(figure.x - 50),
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
            <span className="figure-body">
              <Image
                src={`/images/lineup/${figure.image}.webp`}
                alt=""
                width={figure.width}
                height={figure.height}
                loading="eager"
                sizes="(max-width: 640px) 60vw, 25vw"
              />
              <span
                className="figure-hit"
                style={{ clipPath: `polygon(${figure.hit})` }}
              />
            </span>
            <span className="figure-name">{names.get(figure.slug)}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
