import Image from "next/image";

type Props = {
  photo: { path: string; width: number; height: number };
  alt: string;
  sizes: string;
  eager?: boolean;
};

export function Picture({ photo, alt, sizes, eager }: Props) {
  const { path, width, height } = photo;
  const ratio = Math.min(1, width / height);
  const sources = [
    `${path}-small.webp ${Math.round(600 * ratio)}w`,
    `${path}-medium.webp ${Math.round(800 * ratio)}w`,
    `${path}-large.webp ${Math.round(1200 * ratio)}w`,
    `${path}-extraLarge.webp ${Math.round(1920 * ratio)}w`,
  ];
  return (
    <picture>
      <source srcSet={sources.join(", ")} sizes={sizes} />
      <Image
        unoptimized
        src={path + "-small.webp"}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
    </picture>
  );
}
