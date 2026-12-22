"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { Photo, Video } from "@/domain";
import { Button, Icon, Picture } from "@/ui";
import "photoswipe/style.css";

type Props = { photos: Photo[]; videos: Video[]; name: string };

async function enlarge({ photos, name, current }: Omit<Props, "videos"> & { current: Photo }) {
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
    bgOpacity: .98,
    secondaryZoomLevel: 2,
    showHideAnimationType: "fade",
  });
  viewer.init();
}

function Thumb({ item }: { item: Photo | Video }) {
  return <>
    <Image unoptimized src={item.path + (item.kind === "video" ? "-poster.webp" : "-thumbnail.webp")}
      alt="" width={100} height={100} />
    {item.kind === "video" && <Icon name="play" />}
  </>;
}

export function Media({ photos, videos, name }: Props) {
  const [index, select] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const items = [...photos.slice(0, 1), ...videos, ...photos.slice(1)];
  const current = items[index];
  if (!current) return null;

  function move(step: number) {
    const next = (index + step + items.length) % items.length;
    select(next);
    if (strip.current?.contains(document.activeElement)) {
      strip.current.querySelectorAll("button")[next]?.focus({ preventScroll: true });
    }
    strip.current?.children[next]?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  return <section className="media" aria-label="Project media" onKeyDown={event => {
    if (event.target instanceof HTMLVideoElement || items.length === 1) return;
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }}>
    <div className={items.length === 1 ? "stage single" : "stage"} key={current.path}>
      {current.kind === "video" ?
        <video playsInline controls autoPlay src={current.path + ".webm"} poster={current.path + "-poster.webp"} /> :
        <Button className="enlarge" aria-label="Enlarge photo" onClick={() => enlarge({ photos, current, name })}>
          <Picture photo={current} alt={name} sizes="(max-width: 900px) 100vw, 60vw" eager />
          <span className="circle"><Icon name="zoom" /></span>
        </Button>}
    </div>
    {items.length > 1 && <div className="film">
      <Button className="circle" aria-label="Previous item" onClick={() => move(-1)}><Icon name="left" /></Button>
      <div className="thumbs" ref={strip}>
        {items.map((item, i) => <Button key={item.path} aria-pressed={i === index}
          aria-label={`${item.kind} ${i + 1} of ${items.length}`} onClick={() => select(i)}>
          <Thumb item={item} />
        </Button>)}
      </div>
      <Button className="circle" aria-label="Next item" onClick={() => move(1)}><Icon name="right" /></Button>
    </div>}
  </section>;
}
