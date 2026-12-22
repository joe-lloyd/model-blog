import Image from "next/image";
import type { Photo } from "@/domain";

export function BenchPhoto({ photo }: { photo: Photo }) {
  return (
    <Image
      src={photo.tile}
      alt=""
      width={photo.width}
      height={photo.height}
      sizes="36vw"
      className="bench-photo"
    />
  );
}
