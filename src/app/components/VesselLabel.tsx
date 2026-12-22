import { useId } from "react";
import { labelLines } from "@/domain";

const LEFT = 28;
const RIGHT = 260;
const CURVE = 26;
const TOP = 402;
const BOTTOM = 634;
const HEADING_LINE = 446;
const NAME_LINES = [[538], [508, 564]];
const FOOTER_LINE = 612;
const NAME_WIDTH = 196;
const NAME_SIZE = 58;
const LETTER_WIDTH = 0.44;

const SHAPES = {
  "bottle-large": { viewBox: "0 0 288 864", lift: 0, smallText: 26 },
  "bottle-small": { viewBox: "14 4 260 710", lift: 0, smallText: 35 },
  can: { viewBox: "14 14 260 710", lift: 75, smallText: 35 },
};

export type VesselShape = keyof typeof SHAPES;

function arc(y: number): string {
  return `M${LEFT} ${y}Q${(LEFT + RIGHT) / 2} ${y + CURVE} ${RIGHT} ${y}`;
}

function paper(): string {
  const middle = (LEFT + RIGHT) / 2;
  return `${arc(TOP)}V${BOTTOM}Q${middle} ${BOTTOM + CURVE} ${LEFT} ${BOTTOM}Z`;
}

function nameSize(lines: string[]): number {
  const longest = Math.max(...lines.map((line) => line.length));
  return Math.min(NAME_SIZE, NAME_WIDTH / (longest * LETTER_WIDTH));
}

interface CurvedTextProps {
  y: number;
  text: string;
  className: string;
  fontSize: number;
}

function CurvedText({ y, text, className, fontSize }: CurvedTextProps) {
  const id = useId();
  return (
    <>
      <path id={id} d={arc(y)} fill="none" />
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
  const { viewBox, lift, smallText } = SHAPES[shape];
  const lines = labelLines(name);
  const positions = NAME_LINES[lines.length - 1];
  return (
    <svg viewBox={viewBox} className="vessel-label" aria-hidden="true">
      <g transform={`translate(0 ${-lift})`}>
        <path d={paper()} className="vessel-label-paper" />
        <CurvedText
          y={HEADING_LINE}
          text={heading}
          className="vessel-label-small"
          fontSize={smallText}
        />
        {lines.map((line, index) => (
          <CurvedText
            key={line}
            y={positions[index]}
            text={line}
            className="vessel-label-name"
            fontSize={nameSize(lines)}
          />
        ))}
        {footer && (
          <CurvedText
            y={FOOTER_LINE}
            text={footer}
            className="vessel-label-small"
            fontSize={smallText}
          />
        )}
      </g>
    </svg>
  );
}
