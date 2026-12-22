[![Netlify Status](https://api.netlify.com/api/v1/badges/49e9650f-1906-419b-862f-43a60c7c531b/deploy-status)](https://app.netlify.com/sites/model-blog/deploys)

# Model Blog

A personal blog showcasing miniature painting projects built with Next.js 16, TypeScript, and Tailwind CSS. This is a JAMstack blog that uses MDX for content management, making it easy to maintain and update without a traditional CMS.

The goal is to document painting progress and hopefully provide motivation to paint more models!

## 🚀 Features

- **MDX Content Management**: Write posts in MDX with frontmatter for metadata
- **Image Galleries**: Photoswipe gallery integration for showcasing painted miniatures
- **Video Support**: Embedded video galleries for painting process videos
- **Painting Recipes**: Document painting steps, paints used, and techniques
- **Tag-based Organization**: Categorize projects with tags
- **Dark Mode Support**: Dark theme
- **SEO Optimized**: OpenGraph and Twitter Card metadata
- **Asset Optimization**: Scripts for optimizing images and videos
- **S3 Integration**: Upload optimized assets to AWS S3

## 🏗️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: MDX with gray-matter for frontmatter
- **Image Gallery**: PhotoSwipe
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
description: A brief description of the project
coverImage: image1
imageNames:
  - name: image1
    width: 1920
    height: 1440
tags:
  - tag1
  - tag2
---
```

### Adding Painting Recipes

Use a `<RecipeBlock>` around a Markdown list in the MDX body. The frontmatter fields
`airbrushPaints`, `brushPaints`, `speedPaints` and `washes` take lists of keys from
`src/data/paints.json`. See `src/content/40k-tyranids-lictor.mdx` for an example.

The file name determines the URL and the game filter. Use the prefix `40k-`,
`bloodbowl-`, `fantasy-` or `opr-`. The home page selects featured photos in
`src/app/page.tsx`. Change `picks` in `src/boundary/index.ts` to reorder the first row.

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
/images/{slug}/{imageName}-{size}.webp
/videos/{slug}/{videoName}.webm
```

## 🛠️ Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking
- `pnpm optimize-images` - Optimize images for web
- `pnpm optimize-videos` - Optimize videos for web
- `pnpm upload` - Upload assets to S3

## 📦 Project Structure

```
model-blog/
├── src/
│   ├── app/
│   │   ├── post/[id]/      # Dynamic post pages
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   ├── boundary/           # Post and paint loading
│   ├── domain/             # Game grouping and project search
│   ├── gallery/            # Gallery controls and featured projects
│   ├── project/            # Project viewer and painting notes
│   ├── ui/                 # Shared controls and images
│   └── content/            # MDX blog posts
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

- `NEXT_PUBLIC_AWS_S3_BUCKET` - Public URL to your S3 bucket

## 📄 License

Personal project - feel free to use as inspiration for your own miniature painting blog!
