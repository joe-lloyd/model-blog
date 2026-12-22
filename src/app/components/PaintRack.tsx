import type { PaintGroup, PaintKind } from "@/domain";
import { BottleLabel } from "./BottleLabel";
import { PaintBottle } from "./PaintBottle";

const KIND_LABELS: Record<PaintKind, string> = {
  airbrush: "Airbrush",
  brush: "Brush",
  speed: "Speedpaint",
  wash: "Wash",
};

export function PaintRack({ groups }: { groups: PaintGroup[] }) {
  return (
    <section>
      <h2 className="heading">Paints</h2>
      <div className="rack">
        {groups.map((group) => (
          <section key={group.kind}>
            <h3 className="text-stone">{KIND_LABELS[group.kind]}</h3>
            <ul>
              {group.paints.map((paint) => (
                <li key={paint.name}>
                  <PaintBottle paint={paint} size="large">
                    <BottleLabel paint={paint} />
                  </PaintBottle>
                  <span className="sr-only">
                    {paint.name}, {paint.brand} {paint.range}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
