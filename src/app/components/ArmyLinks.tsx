import Link from "next/link";
import { ARMIES } from "@/domain";

export function ArmyLinks() {
  return (
    <ul className="-mx-gutter flex gap-6 overflow-x-auto px-gutter [scrollbar-width:none] sm:mx-0 sm:px-0">
      {ARMIES.map((army) => (
        <li key={army.id} className="shrink-0">
          <Link
            href={`/#${army.id}`}
            className="text-stone transition-colors hover:text-bone"
          >
            {army.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
