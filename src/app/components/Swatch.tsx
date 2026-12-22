import type { CSSProperties } from "react";
import type { Paint } from "@/domain";

export function Swatch({ paint }: { paint: Paint | null }) {
  if (!paint) return <span className="swatch" />;
  const style: CSSProperties & Record<"--paint", string> = {
    "--paint": paint.color,
  };
  return <span className="swatch" data-kind={paint.kind} style={style} />;
}
