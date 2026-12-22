const bucket =
  process.env.NEXT_PUBLIC_AWS_S3_BUCKET ??
  "https://modelblogbucket.s3.eu-central-1.amazonaws.com";

type PhotoSize = "small" | "large" | "extraLarge";

export function photoUrl(slug: string, name: string, size: PhotoSize): string {
  return `${bucket}/images/${slug}/${name}-${size}.webp`;
}

export function videoUrl(slug: string, file: string): string {
  return `${bucket}/videos/${slug}/${file}`;
}
