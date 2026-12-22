"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Photo, Video } from "@/domain";
import { Button, Icon, Picture } from "@/ui";
import "photoswipe/style.css";

type Props = { photos: Photo[]; videos: Video[]; name: string };

async function enlarge({
  photos,
  name,
  current,
  onClose,
}: Omit<StageProps, "single" | "current"> & { current: Photo }) {
  const { default: PhotoSwipe } = await import("photoswipe");
  const viewer = new PhotoSwipe({
    dataSource: photos.map(({ path, width, height }, index) => {
      const scale = 1920 / Math.max(width, height);
      return {
        src: path + "-extraLarge.webp",
        width: Math.round(width * scale),
        height: Math.round(height * scale),
        alt: `${name}, photo ${index + 1}`,
      };
    }),
    index: photos.indexOf(current),
    bgOpacity: 0.98,
    secondaryZoomLevel: 2,
    showHideAnimationType: "fade",
  });
  viewer.on("destroy", () => {
    const photo = photos[viewer.currIndex];
    if (photo) onClose(photo);
  });
  viewer.init();
}

function Thumb({ item }: { item: Photo | Video }) {
  return (
    <>
      <Image
        unoptimized
        src={item.path + (item.kind === "video" ? "-poster.webp" : "-thumbnail.webp")}
        alt=""
        width={100}
        height={100}
      />
      {item.kind === "video" && <Icon name="play" />}
    </>
  );
}

export function Media({ photos, videos, name }: Props) {
  const [index, select] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const items = [...photos.slice(0, 1), ...videos, ...photos.slice(1)];
  const current = items[index];
  if (!current) return null;

  function move(step: number) {
    show((index + step + items.length) % items.length);
  }

  function show(next: number) {
    select(next);
    if (strip.current && (strip.current.contains(document.activeElement) || items[next]?.kind === "video")) {
      strip.current.querySelectorAll("button")[next]?.focus({ preventScroll: true });
    }
    strip.current?.children[next]?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  return (
    <section
      className="media"
      aria-label="Project media"
      onKeyDown={(event) => {
        if (event.target instanceof HTMLVideoElement || items.length === 1) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <Stage
        photos={photos}
        current={current}
        single={items.length === 1}
        name={name}
        onClose={(photo) => show(items.indexOf(photo))}
      />
      {items.length > 1 && <Film items={items} index={index} strip={strip} move={move} show={show} />}
    </section>
  );
}

type FilmProps = {
  items: (Photo | Video)[];
  index: number;
  strip: React.RefObject<HTMLDivElement | null>;
  move: (step: number) => void;
  show: (index: number) => void;
};

function Film({ items, index, strip, move, show }: FilmProps) {
  return (
    <div className="film">
      <Button className="circle" aria-label="Previous item" onClick={() => move(-1)}>
        <Icon name="left" />
      </Button>
      <div className="thumbs" ref={strip}>
        {items.map((item, i) => (
          <Button
            key={item.path}
            aria-pressed={i === index}
            aria-label={`${item.kind} ${i + 1} of ${items.length}`}
            onClick={() => show(i)}
          >
            <Thumb item={item} />
          </Button>
        ))}
      </div>
      <Button className="circle" aria-label="Next item" onClick={() => move(1)}>
        <Icon name="right" />
      </Button>
    </div>
  );
}
type StageProps = Omit<Props, "videos"> & {
  current: Photo | Video;
  single: boolean;
  onClose: (photo: Photo) => void;
};

function Stage({ current, single, photos, name, onClose }: StageProps) {
  return (
    <div className={single ? "stage single" : "stage"}>
      {current.kind === "video" ? (
        <video
          key={current.path}
          playsInline
          controls
          autoPlay
          src={current.path + ".webm"}
          poster={current.path + "-poster.webp"}
        />
      ) : (
        <Button
          className="enlarge"
          aria-label="Enlarge photo"
          onClick={() => enlarge({ photos, current, name, onClose })}
        >
          <Picture photo={current} alt={name} sizes="(max-width: 900px) 100vw, 60vw" eager />
          <span className="circle">
            <Icon name="zoom" />
          </span>
        </Button>
      )}
    </div>
  );
}
