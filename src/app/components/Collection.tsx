"use client";

import type { ReactNode } from "react";
import { groupByArmy, searchPosts, type PostSummary } from "@/domain";
import { SearchField, TextButton } from "@/ui";
import { ArmyLinks } from "./ArmyLinks";
import { ModelRows } from "./ModelRows";
import { useSearchQuery } from "./useSearchQuery";

interface CollectionProps {
  posts: PostSummary[];
  hero: ReactNode;
}

export function Collection({ posts, hero }: CollectionProps) {
  const [query, setQuery] = useSearchQuery();
  const isSearching = query.trim() !== "";
  const matches = searchPosts(posts, query);

  return (
    <>
      <div className="site-bar">
        <nav aria-label="Armies" className="min-w-0 flex-1">
          <ArmyLinks onSelect={() => isSearching && setQuery("")} />
        </nav>
        <SearchField label="Search" value={query} onChange={setQuery} />
      </div>
      {!isSearching && hero}
      <main className="min-h-screen px-gutter pb-32">
        {isSearching && (
          <h1 className="sr-only" aria-live="polite">
            {matches.length} models match {query}
          </h1>
        )}
        {groupByArmy(matches).map((section) => (
          <section key={section.id} id={section.id} className="army">
            <h2 className="heading mb-6">{section.label}</h2>
            <ModelRows posts={section.posts} transition="morph" />
          </section>
        ))}
        {matches.length === 0 && (
          <p className="pt-16 text-2xl">
            No models match “{query}”.{" "}
            <TextButton onClick={() => setQuery("")}>Clear search</TextButton>
          </p>
        )}
      </main>
    </>
  );
}
