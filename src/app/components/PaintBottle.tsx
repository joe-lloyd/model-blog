import type { CSSProperties, ReactNode } from "react";
import type { Paint } from "@/domain";

interface PaintBottleProps {
  paint: Paint;
  size: "small" | "large";
  children?: ReactNode;
}

export function PaintBottle({ paint, size, children }: PaintBottleProps) {
  const style: CSSProperties & Record<"--paint", string> = {
    "--paint": paint.color,
  };
  return (
    <span className="bottle" data-size={size} style={style}>
      {children}
    </span>
  );
}
