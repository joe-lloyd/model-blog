import type { PaintGroup, PaintKind } from "@/domain";
import { PaintBottle } from "./PaintBottle";

const KIND_LABELS: Record<PaintKind, string> = {
  airbrush: "Airbrush",
  brush: "Brush",
  speed: "Speedpaint",
  wash: "Wash",
};

export function PaintRack({ groups }: { groups: PaintGroup[] }) {
  const brands = new Set(
    groups.flatMap((group) => group.paints.map((paint) => paint.brand)),
  );
  return (
    <section>
      <h2 className="heading">Paints</h2>
      <p className="mt-2 text-stone">{[...brands].join(" and ")}</p>
      <div className="rack">
        {groups.map((group) => (
          <section key={group.kind}>
            <h3 className="text-stone">{KIND_LABELS[group.kind]}</h3>
            <ul>
              {group.paints.map((paint) => (
                <li key={paint.name}>
                  <PaintBottle paint={paint} size="large" />
                  {paint.name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
