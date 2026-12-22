import type { PaintGroup, PaintKind } from "@/domain";
import { Swatch } from "./Swatch";

const KIND_LABELS: Record<PaintKind, string> = {
  airbrush: "airbrush paints",
  brush: "brush paints",
  speed: "speedpaints",
  wash: "washes",
};

function groupLabel({ kind, paints }: PaintGroup): string {
  const brands = [...new Set(paints.map((paint) => paint.brand))];
  return `${brands.join(" and ")} ${KIND_LABELS[kind]}`;
}

export function PaintRack({ groups }: { groups: PaintGroup[] }) {
  return (
    <section className="bench-paints">
      <h2 className="heading mb-8">Paints</h2>
      <div className="paint-rack">
        {groups.map((group) => (
          <div key={group.kind}>
            <h3 className="mb-3 text-stone">{groupLabel(group)}</h3>
            <ul className="space-y-3">
              {group.paints.map((paint) => (
                <li key={paint.name} className="flex items-center gap-4">
                  <Swatch paint={paint} />
                  {paint.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
