import Image from "next/image";
import { justifyRows, type Photo, type Video } from "@/domain";
import { TILE_SIZES } from "./ModelTile";
import { PhotoCell, PhotoRow, PhotoRows, ZoomLink } from "@/ui";

function PostVideo({ video, label }: { video: Video; label: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={video.poster}
      src={video.source}
      aria-label={label}
      className="cell-media"
    />
  );
}

function PostPhoto({ photo, label }: { photo: Photo; label: string }) {
  return (
    <ZoomLink photo={photo} className="block">
      <Image
        src={photo.src}
        alt={label}
        width={photo.width}
        height={photo.height}
        sizes={TILE_SIZES}
        className="cell-media"
      />
    </ZoomLink>
  );
}

const VIDEO_SPAN = 2;

interface PostMediaProps {
  name: string;
  photos: Photo[];
  videos: Video[];
}

export function PostMedia({ name, photos, videos }: PostMediaProps) {
  if (photos.length + videos.length === 0) return null;
  const rows = justifyRows([
    ...videos.map((video) => ({ ...video, minSpan: VIDEO_SPAN })),
    ...photos,
  ]);
  return (
    <section aria-label="Photos and videos">
      <PhotoRows>
        {rows.map(({ items, slack }) => (
          <PhotoRow key={items[0].name} slack={slack}>
            {items.map((item) => (
              <PhotoCell key={item.name} width={item.width} height={item.height}>
                {"poster" in item ? (
                  <PostVideo video={item} label={`Video of ${name}`} />
                ) : (
                  <PostPhoto photo={item} label={`${name}, photo ${photos.indexOf(item) + 2}`} />
                )}
              </PhotoCell>
            ))}
          </PhotoRow>
        ))}
      </PhotoRows>
    </section>
  );
}
