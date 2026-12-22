import type { CSSProperties } from "react";
import type { Paint } from "@/domain";

interface PaintBottleProps {
  paint: Paint;
  size: "small" | "large";
}

export function PaintBottle({ paint, size }: PaintBottleProps) {
  const style: CSSProperties & Record<"--paint", string> = {
    "--paint": paint.color,
  };
  return <span className="bottle" data-size={size} style={style} />;
}
