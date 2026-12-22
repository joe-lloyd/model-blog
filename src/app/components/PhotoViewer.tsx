"use client";

import "photoswipe/style.css";
import { useEffect, useRef, type ReactNode } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";

export function PhotoViewer({ children }: { children: ReactNode }) {
  const gallery = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gallery.current) return;
    const lightbox = new PhotoSwipeLightbox({
      gallery: gallery.current,
      children: "a[data-pswp-width]",
      pswpModule: () => import("photoswipe"),
      bgOpacity: 0.96,
      wheelToZoom: true,
    });
    lightbox.init();
    return () => lightbox.destroy();
  }, []);

  return <div ref={gallery}>{children}</div>;
}
