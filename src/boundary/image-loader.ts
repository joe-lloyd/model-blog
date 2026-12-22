import type { ImageLoaderProps } from "next/image";

const SIZES = [
  { upTo: 600, name: "small" },
  { upTo: 800, name: "medium" },
  { upTo: 1200, name: "large" },
];

export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (src.startsWith("/")) {
    return width <= 600 ? src.replace(".webp", "-small.webp") : src;
  }
  const size = SIZES.find(({ upTo }) => width <= upTo)?.name ?? "extraLarge";
  return `${src}-${size}.webp`;
}
