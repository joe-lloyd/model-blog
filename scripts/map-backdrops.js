const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");
const sharp = require("sharp");

const contentDir = path.join(__dirname, "../src/content");
const mediaDir = path.join(__dirname, "media-out/images");
const outputFile = path.join(__dirname, "../src/data/backdrops.json");
const bucket =
  process.env.NEXT_PUBLIC_AWS_S3_BUCKET ??
  "https://modelblogbucket.s3.eu-central-1.amazonaws.com";

const EDGE = 0.02;
const STOPS = 16;

async function readCover(slug, cover) {
  const local = path.join(mediaDir, slug, `${cover}-small.webp`);
  if (fs.existsSync(local)) return fs.readFileSync(local);
  const response = await fetch(
    `${bucket}/images/even/${slug}/${cover}-small.webp`,
  );
  if (!response.ok) throw new Error(`${slug}/${cover}: ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function sampleEdge(image, side) {
  const { width, height } = await sharp(image).metadata();
  const strip = Math.max(2, Math.round(width * EDGE));
  const column = await sharp(image)
    .extract({
      left: side === "left" ? 0 : width - strip,
      top: 0,
      width: strip,
      height,
    })
    .toBuffer();
  const pixels = await sharp(column)
    .resize(1, STOPS, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer();
  return Array.from(
    { length: STOPS },
    (_, i) => `#${pixels.subarray(i * 3, i * 3 + 3).toString("hex")}`,
  );
}

async function mapBackdrops() {
  const backdrops = {};
  for (const file of fs.readdirSync(contentDir).sort()) {
    const slug = path.basename(file, ".mdx");
    const { data } = matter(fs.readFileSync(path.join(contentDir, file)));
    const cover = data.coverImage ?? data.imageNames[0].name;
    const image = await readCover(slug, cover);
    backdrops[slug] = {
      left: await sampleEdge(image, "left"),
      right: await sampleEdge(image, "right"),
    };
  }
  fs.writeFileSync(outputFile, `${JSON.stringify(backdrops, null, 2)}\n`);
  console.log(`Mapped ${Object.keys(backdrops).length} backdrops.`);
}

mapBackdrops().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
