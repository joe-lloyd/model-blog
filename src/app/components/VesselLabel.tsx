import { useId } from "react";
import { labelLines } from "@/domain";

const CENTER = 280;
const LETTER_WIDTH = 0.44;
const TEXT_WIDTH = 270;

const SHAPES = {
  bottle: { viewBox: "70 0 490 878", radius: 190, bend: 23, top: 566 },
  can: { viewBox: "70 0 490 857", radius: 166, bend: 20, top: 461 },
};
const BEND_GROWTH = 0.05;

const LAYOUTS = {
  plain: { heading: 46, name: 92, top: 0, one: 115, two: [79, 152] },
  footed: { heading: 38, name: 76, top: 3, one: 100, two: [72, 135] },
};
const FOOTER = { size: 33, offset: 179 };

export type VesselShape = keyof typeof SHAPES;

function fitted(size: number, texts: string[]): number {
  const longest = Math.max(...texts.map((text) => text.length));
  return Math.min(size, TEXT_WIDTH / (longest * LETTER_WIDTH));
}

interface CurvedTextProps {
  shape: VesselShape;
  offset: number;
  text: string;
  className: string;
  fontSize: number;
}

function CurvedText({
  shape,
  offset,
  text,
  className,
  fontSize,
}: CurvedTextProps) {
  const id = useId();
  const { radius, bend, top } = SHAPES[shape];
  const lowest = top + offset;
  const depth = bend + lowest * BEND_GROWTH;
  const start = `${CENTER - radius} ${lowest - depth}`;
  const end = `${CENTER + radius} ${lowest - depth}`;
  return (
    <>
      <path
        id={id}
        d={`M${start}A${radius} ${depth} 0 0 0 ${end}`}
        fill="none"
      />
      <text className={className} fontSize={fontSize}>
        <textPath href={`#${id}`} startOffset="50%">
          {text}
        </textPath>
      </text>
    </>
  );
}

interface VesselLabelProps {
  shape: VesselShape;
  heading: string;
  name: string;
  footer: string | null;
}

export function VesselLabel({
  shape,
  heading,
  name,
  footer,
}: VesselLabelProps) {
  const layout = footer ? LAYOUTS.footed : LAYOUTS.plain;
  const lines = labelLines(name);
  const offsets = lines.length === 1 ? [layout.one] : layout.two;
  return (
    <svg
      viewBox={SHAPES[shape].viewBox}
      className="vessel-label"
      aria-hidden="true"
    >
      <CurvedText
        shape={shape}
        offset={layout.top}
        text={heading}
        className="vessel-label-small"
        fontSize={fitted(layout.heading, [heading])}
      />
      {lines.map((line, index) => (
        <CurvedText
          key={line}
          shape={shape}
          offset={offsets[index]}
          text={line}
          className="vessel-label-name"
          fontSize={fitted(layout.name, lines)}
        />
      ))}
      {footer && (
        <CurvedText
          shape={shape}
          offset={FOOTER.offset}
          text={footer}
          className="vessel-label-small"
          fontSize={fitted(FOOTER.size, [footer])}
        />
      )}
    </svg>
  );
}
