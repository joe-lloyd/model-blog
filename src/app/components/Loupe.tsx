"use client";

import { useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import type { Photo } from "@/domain";
import { ZoomLink } from "@/ui";

const MAGNIFICATION = 2.5;

interface LoupeProps {
  photo: Photo;
  label: string;
  children: ReactNode;
}

export function Loupe({ photo, label, children }: LoupeProps) {
  const [lens, setLens] = useState<CSSProperties | null>(null);

  const moveLens = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const frame = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - frame.left;
    const y = event.clientY - frame.top;
    setLens({
      left: x,
      top: y,
      backgroundImage: `url("${photo.full}")`,
      backgroundSize: `${frame.width * MAGNIFICATION}px ${frame.height * MAGNIFICATION}px`,
      backgroundPosition: `calc(var(--lens) / 2 - ${x * MAGNIFICATION}px) calc(var(--lens) / 2 - ${y * MAGNIFICATION}px)`,
    });
  };

  return (
    <ZoomLink
      photo={photo}
      aria-label={label}
      className="loupe"
      onPointerMove={moveLens}
      onPointerLeave={() => setLens(null)}
    >
      {children}
      {lens && <span className="loupe-lens" style={lens} />}
    </ZoomLink>
  );
}
