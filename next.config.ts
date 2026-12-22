import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./src/boundary/image-loader.ts",
    deviceSizes: [600, 800, 1200, 1920],
    imageSizes: [],
  },
};

export default nextConfig;
