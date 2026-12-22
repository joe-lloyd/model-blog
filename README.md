[![Netlify Status](https://api.netlify.com/api/v1/badges/49e9650f-1906-419b-862f-43a60c7c531b/deploy-status)](https://app.netlify.com/sites/model-blog/deploys)

# Model Blog

A personal blog showcasing miniature painting projects built with Next.js 16, TypeScript, and Tailwind CSS. This is a JAMstack blog that uses MDX for content management, making it easy to maintain and update without a traditional CMS.

The goal is to document painting progress and hopefully provide motivation to paint more models!

## 🚀 Features

- **Line-up**: The home page opens on cut-out models standing on one shelf; each links to its page
- **Armies and search**: Models are grouped by army. Search covers name, army, maker and tags, and stays in the URL so Back restores it
- **Next and previous**: Every model page steps through the rest of its army
- **Magnifier**: Hover over the main photo on a model page to inspect the brushwork
- **Photo viewer**: Full-screen viewing with zoom, swipe and keyboard control (PhotoSwipe)
- **Painting Recipes**: Paints stand on a rack of bottles, and each recipe step shows the bottles it names. One bottle image is tinted with the colour from `src/data/paints.json`, and its label shows the brand, name and range, so a new paint needs only an entry there
- **MDX Content Management**: Write posts in MDX with frontmatter for metadata
- **SEO Optimized**: OpenGraph and Twitter Card metadata
- **Asset Optimization**: Scripts for optimizing images and videos
- **S3 Integration**: Upload optimized assets to AWS S3

## 🏗️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: MDX with gray-matter for frontmatter, validated with Zod at build time
- **Photo viewer**: PhotoSwipe
- **Deployment**: Netlify

## 🎯 Getting Started

First, install dependencies:

```bash
pnpm install --ignore-scripts
```

Then run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the blog.

## 📝 Content Structure

Content is stored in `src/content/` as MDX files. Each file represents a blog post about a painting project.

### Basic Frontmatter

```yaml
---
slug: my-project-slug
date: January 2026
title: My Awesome Project
army: tyranids
name: Awesome Project
description: A brief description of the project
imageNames:
  - name: image1
    width: 1920
    height: 1440
  - name: image2
    width: 1920
    height: 2560
tags:
  - tag1
  - tag2
---
```

### Adding Painting Recipes

List the paints in the frontmatter by their key in `src/data/paints.json`:

```yaml
airbrushPaints:
  - matt-gray-ap
brushPaints:
  - worn-stone-ap
speedPaints:
  - grim-black-ap-speed
washes:
  - strong-tone-ap-wash
```

Then write the steps in the body:

```mdx
<RecipeBlock>

Recipe Steps

1. Zenith prime
2. Grim Black speed paint for the carapace

</RecipeBlock>
```

A step shows a bottle for every paint it mentions by its full name. A "Zenith
prime" step shows two spray cans, black and white. For a dark grey undercoat, add
`primer: dark-grey` to the frontmatter.

### Adding a Model to the Line-up

Put a transparent WebP cut-out in `public/images/lineup/`, plus a copy at about
half size named `{name}-small.webp`. The model fills the top two thirds of the
image and its reflection fills the rest. Add an entry to
`src/app/components/figures.ts`: `width` and `height` are the size of the model
without its reflection, `x` and `floor` place it on the shelf, `scale` sets its
height, and `hit` is the polygon that reacts to the pointer.

### Supported Fields

- `slug`: Unique identifier for the post (required)
- `title`: Full title, used for search engines and link previews (required)
- `name`: Short name shown on the site (required)
- `army`: `tyranids`, `blood-bowl`, `dark-elves` or `orks-and-chaos` (required; add new ones to `ARMIES` in `src/domain/post.ts`)
- `description`: Short description, such as who made the model (required)
- `date`: Month and year, such as `January 2026` (required)
- `imageNames`: Images with their width and height; `map-media` writes these (required)
- `coverImage`: Name of the image to lead with (optional, defaults to the first)
- `videoNames`: Videos with their poster, width and height; `map-media` writes these (optional)
- `tags`: Array of tags used by search (optional)
- `airbrushPaints`, `brushPaints`, `speedPaints`, `washes`: Paint keys (optional)

The build fails with the file name and field when something is missing.

## 🎨 Assets

### Image Workflow

1. Place original images in a subdirectory matching the post's `slug` within `scripts/media-in/images/` (e.g., `scripts/media-in/images/my-project-slug/`)
2. Run the optimization script:

   ```bash
   pnpm optimize-images
   ```

   This creates multiple sizes (small, medium, large) in WebP format

3. Upload to S3:

   ```bash
   pnpm upload
   ```

### Video Workflow

1. Place original videos in a subdirectory matching the post's `slug` within `scripts/media-in/videos/` (e.g., `scripts/media-in/videos/my-project-slug/`)
2. Run the video optimization script:

   ```bash
   pnpm optimize-videos
   ```

   You may need to install ffmpeg first: `brew install ffmpeg`

3. Upload to S3:

   ```bash
   pnpm upload
   ```

### S3 Bucket Structure

Images and videos are served from AWS S3 with the following structure:

```
/images/even/{slug}/{imageName}-{size}.webp
/videos/{slug}/{videoName}.mp4
```

The photos in `images/even/` had their blue and brown colour casts evened out in
December 2026, using the black backdrop as a grey card. The photos as they were
first uploaded are still in `/images/{slug}/`.

## 🛠️ Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking
- `pnpm test` - Run the domain tests
- `pnpm optimize-images` - Optimize images for web
- `pnpm optimize-videos` - Optimize videos for web
- `pnpm upload` - Upload assets to S3
- `pnpm map-media` - Write image and video sizes into the posts
- `pnpm map-backdrops` - Sample the edges of each cover photo, so its backdrop can fill the page
- `pnpm process-media` - Run all five media steps in order

## 📦 Project Structure

```
model-blog/
├── src/
│   ├── app/
│   │   ├── components/     # Line-up, stage, recipe and the other page parts
│   │   ├── post/[id]/      # Model pages
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   ├── boundary/           # Reads and validates posts, paints and media URLs
│   ├── domain/             # Grouping, search, photo rows and recipe matching
│   ├── ui/                 # Shared UI primitives
│   ├── data/               # Paint catalogue
│   └── content/            # MDX posts
├── public/                 # Static assets
├── scripts/                # Utility scripts
│   ├── optimize-images.js
│   ├── optimize-videos.js
│   └── upload-to-s3.js
└── ...config files
```

## 🚀 Deployment

The blog is automatically deployed to Netlify on every push to the main branch. The deployment status badge is shown at the top of this README.

### Environment Variables

Set the following environment variables for S3 uploads:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `S3_BUCKET_NAME`

For the Next.js app:

- `NEXT_PUBLIC_AWS_S3_BUCKET` - Public URL of the S3 bucket (optional, defaults to the live one)

## 📄 License

Personal project - feel free to use as inspiration for your own miniature painting blog!
