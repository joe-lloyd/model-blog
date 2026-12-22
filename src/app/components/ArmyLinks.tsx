import Link from "next/link";
import { ARMIES } from "@/domain";

export function ArmyLinks({ onSelect }: { onSelect?: () => void }) {
  return (
    <ul className="flex gap-6 overflow-x-auto [scrollbar-width:none]">
      {ARMIES.map((army) => (
        <li key={army.id} className="shrink-0">
          <Link
            href={`/#${army.id}`}
            onClick={onSelect}
            className="text-stone transition-colors hover:text-bone"
          >
            {army.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
