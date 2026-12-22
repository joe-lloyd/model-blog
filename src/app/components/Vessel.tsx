import type { CSSProperties, ReactNode } from "react";
import type { Paint, Primer } from "@/domain";
import { VesselLabel, type VesselShape } from "./VesselLabel";

interface VesselProps {
  shape: VesselShape;
  color: string;
  children: ReactNode;
}

function Vessel({ shape, color, children }: VesselProps) {
  const style: CSSProperties & Record<"--paint", string> = { "--paint": color };
  return (
    <span className="vessel" data-shape={shape} style={style}>
      {children}
    </span>
  );
}

interface PaintBottleProps {
  paint: Paint;
  size: "small" | "large";
}

export function PaintBottle({ paint, size }: PaintBottleProps) {
  const shape = size === "large" ? "bottle-large" : "bottle-small";
  return (
    <Vessel shape={shape} color={paint.color}>
      <VesselLabel
        shape={shape}
        heading={paint.brand}
        name={paint.name}
        footer={size === "large" ? paint.range : null}
      />
    </Vessel>
  );
}

export function PrimerCan({ primer }: { primer: Primer }) {
  return (
    <Vessel shape="can" color={primer.color}>
      <VesselLabel
        shape="can"
        heading="Primer"
        name={primer.name}
        footer={null}
      />
      <span className="sr-only">{primer.name} primer, </span>
    </Vessel>
  );
}
