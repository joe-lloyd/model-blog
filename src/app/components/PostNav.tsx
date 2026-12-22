import Link from "next/link";
import type { PostSummary } from "@/domain";
import { ArrowIcon } from "@/ui";
import { ArmyLinks } from "./ArmyLinks";

interface PostNavProps {
  neighbours: { previous: PostSummary; next: PostSummary } | null;
}

export function PostNav({ neighbours }: PostNavProps) {
  return (
    <nav aria-label="Site" className="site-bar">
      <Link href="/" className="font-display text-2xl text-bone">
        Joe’s Painted Models
      </Link>
      <div className="hidden min-w-0 flex-1 sm:block">
        <ArmyLinks />
      </div>
      {neighbours && (
        <div className="ml-auto flex gap-1">
          <Link
            href={`/post/${neighbours.previous.slug}`}
            aria-label={`Previous: ${neighbours.previous.name}`}
            className="step-link"
          >
            <ArrowIcon direction="left" />
          </Link>
          <Link
            href={`/post/${neighbours.next.slug}`}
            aria-label={`Next: ${neighbours.next.name}`}
            className="step-link"
          >
            <ArrowIcon direction="right" />
          </Link>
        </div>
      )}
    </nav>
  );
}
