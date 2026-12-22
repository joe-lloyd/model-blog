import { ViewTransition, type CSSProperties } from "react";
import Image from "next/image";
import type { Backdrop, Photo } from "@/domain";
import { Loupe } from "./Loupe";
import { TILE_SIZES } from "./ModelTile";

type StageStyle = CSSProperties &
  Record<"--ratio" | "--edge" | "--left" | "--right", number | string>;

function stageStyle(cover: Photo, backdrop: Backdrop | null): StageStyle {
  const ratio = cover.width / cover.height;
  const pitch = "var(--pitch), var(--pitch)";
  return {
    "--ratio": ratio,
    "--edge": ratio < 1 ? "12%" : "5%",
    "--left": `linear-gradient(${backdrop?.left.join(", ") ?? pitch})`,
    "--right": `linear-gradient(${backdrop?.right.join(", ") ?? pitch})`,
  };
}

interface StageProps {
  slug: string;
  name: string;
  maker: string;
  date: string;
  cover: Photo;
  backdrop: Backdrop | null;
}

export function Stage({ slug, name, maker, date, cover, backdrop }: StageProps) {
  const { src, width, height } = cover;
  return (
    <header className="stage" style={stageStyle(cover, backdrop)}>
      <div className="stage-photo">
        <Loupe photo={cover} label={`Enlarge ${name}`}>
          <ViewTransition name={`cover-${slug}`} share="morph" default="none">
            <div className="stage-image">
              <Image
                src={src}
                alt=""
                width={width}
                height={height}
                sizes={TILE_SIZES}
                loading="eager"
                decoding="sync"
              />
              <Image
                src={src}
                alt={name}
                width={width}
                height={height}
                sizes="(max-width: 640px) 100vw, (max-aspect-ratio: 4/3) 100vw, 115svh"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </ViewTransition>
        </Loupe>
      </div>
      <div className="stage-title">
        <h1>{name}</h1>
        <p>{maker}</p>
        <p>{date}</p>
      </div>
    </header>
  );
}
