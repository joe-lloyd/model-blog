"use client";

import "photoswipe/style.css";
import { useEffect, useRef, type ReactNode } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";

function closeOnBack(lightbox: PhotoSwipeLightbox): () => void {
  let isOnHistory = false;
  const onBack = () => {
    if (!isOnHistory) return;
    isOnHistory = false;
    lightbox.pswp?.close();
  };
  lightbox.on("beforeOpen", () => {
    window.history.pushState(null, "", window.location.href);
    isOnHistory = true;
  });
  lightbox.on("close", () => {
    if (!isOnHistory) return;
    isOnHistory = false;
    window.history.back();
  });
  window.addEventListener("popstate", onBack);
  return () => window.removeEventListener("popstate", onBack);
}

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
    const stopListening = closeOnBack(lightbox);
    lightbox.init();
    return () => {
      stopListening();
      lightbox.destroy();
    };
  }, []);

  return <div ref={gallery}>{children}</div>;
}
