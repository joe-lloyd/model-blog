export const mediaOrigin =
  process.env.NEXT_PUBLIC_AWS_S3_BUCKET ??
  "https://modelblogbucket.s3.eu-central-1.amazonaws.com";

export function photoBase(slug: string, name: string): string {
  return `${mediaOrigin}/images/even/${slug}/${name}`;
}

export function photoUrl(
  slug: string,
  name: string,
  size: "small" | "extraLarge",
): string {
  return `${photoBase(slug, name)}-${size}.webp`;
}

export function videoUrl(slug: string, file: string): string {
  return `${mediaOrigin}/videos/${slug}/${file}`;
}
