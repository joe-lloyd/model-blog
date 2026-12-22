import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PostSummary } from "@/domain";
import { PhotoCell } from "@/ui";

export const TILE_SIZES = "(max-width: 640px) 50vw, 27vw";

interface ModelTileProps {
  post: PostSummary;
  transition: "morph" | "none";
}

export function ModelTile({ post, transition }: ModelTileProps) {
  const { cover, name, slug } = post;
  const transitionName = transition === "morph" ? `cover-${slug}` : "auto";
  return (
    <PhotoCell width={cover.width} height={cover.height}>
      <Link href={`/post/${slug}`} className="tile">
        <ViewTransition name={transitionName} share="morph" default="none">
          <Image
            src={cover.src}
            alt=""
            width={cover.width}
            height={cover.height}
            sizes={TILE_SIZES}
            className="tile-photo"
          />
        </ViewTransition>
        <span className="tile-name">{name}</span>
      </Link>
    </PhotoCell>
  );
}
