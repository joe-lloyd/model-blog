import type { CSSProperties } from "react";
import type { Paint, Primer } from "@/domain";
import { VesselLabel } from "./VesselLabel";

function tint(color: string): CSSProperties & Record<"--paint", string> {
  return { "--paint": color };
}

interface PaintBottleProps {
  paint: Paint;
  size: "small" | "large";
}

export function PaintBottle({ paint, size }: PaintBottleProps) {
  return (
    <span className="vessel" data-shape="bottle" style={tint(paint.color)}>
      <VesselLabel
        shape="bottle"
        heading={paint.brand}
        name={paint.name}
        footer={size === "large" ? paint.range : null}
      />
    </span>
  );
}

export function PrimerCan({ primer }: { primer: Primer }) {
  return (
    <span className="vessel" data-shape="can" style={tint(primer.color)}>
      <VesselLabel
        shape="can"
        heading="Primer"
        name={primer.name}
        footer={null}
      />
      <span className="sr-only">{primer.name} primer, </span>
    </span>
  );
}
