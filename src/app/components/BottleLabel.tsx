import { useId } from "react";
import { labelLines, type Paint } from "@/domain";

const LEFT = 28;
const RIGHT = 260;
const CURVE = 26;
const TOP = 402;
const BOTTOM = 634;
const BRAND_LINE = 446;
const NAME_LINES = [[538], [508, 564]];
const RANGE_LINE = 612;
const NAME_WIDTH = 196;
const NAME_SIZE = 58;
const LETTER_WIDTH = 0.44;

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
  fontSize?: number;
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

export function BottleLabel({ paint }: { paint: Paint }) {
  const lines = labelLines(paint.name);
  const positions = NAME_LINES[lines.length - 1];
  return (
    <svg viewBox="0 0 288 864" className="bottle-label" aria-hidden="true">
      <path d={paper()} className="bottle-label-paper" />
      <CurvedText
        y={BRAND_LINE}
        text={paint.brand}
        className="bottle-label-small"
      />
      {lines.map((line, index) => (
        <CurvedText
          key={line}
          y={positions[index]}
          text={line}
          className="bottle-label-name"
          fontSize={nameSize(lines)}
        />
      ))}
      {paint.range && (
        <CurvedText
          y={RANGE_LINE}
          text={paint.range}
          className="bottle-label-small"
        />
      )}
    </svg>
  );
}
