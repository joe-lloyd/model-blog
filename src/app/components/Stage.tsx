import { ViewTransition, type CSSProperties } from "react";
import Image from "next/image";
import type { Photo } from "@/domain";
import { Loupe } from "./Loupe";

const BACKDROP_SIDES = {
  left: "stage-backdrop-left",
  right: "stage-backdrop-right",
};

interface BackdropProps {
  cover: Photo;
  side: keyof typeof BACKDROP_SIDES;
}

function Backdrop({ cover, side }: BackdropProps) {
  return (
    <div className={`stage-backdrop ${BACKDROP_SIDES[side]}`}>
      <Image
        src={cover.tile}
        alt=""
        width={cover.width}
        height={cover.height}
        sizes="30vw"
        loading="eager"
      />
    </div>
  );
}

interface StageProps {
  slug: string;
  name: string;
  maker: string;
  date: string;
  cover: Photo;
}

export function Stage({ slug, name, maker, date, cover }: StageProps) {
  const ratio = cover.width / cover.height;
  const style: CSSProperties & Record<"--ratio" | "--edge", number | string> = {
    "--ratio": ratio,
    "--edge": ratio < 1 ? "12%" : "5%",
  };
  return (
    <header className="stage" style={style}>
      <div className="stage-photo">
        <Backdrop cover={cover} side="left" />
        <Backdrop cover={cover} side="right" />
        <Loupe photo={cover} label={`Enlarge ${name}`}>
          <ViewTransition name={`cover-${slug}`} share="morph" default="none">
            <Image
              src={cover.full}
              alt={name}
              width={cover.width}
              height={cover.height}
              preload
              sizes={`(max-width: 640px) 100vw, calc(86svh * ${ratio.toFixed(2)})`}
              className="stage-image"
            />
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
