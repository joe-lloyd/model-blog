"use client";

import { useState } from "react";
import { groupByArmy, searchPosts, type PostSummary } from "@/domain";
import { SearchField, TextButton } from "@/ui";
import { ArmyLinks } from "./ArmyLinks";
import { ModelRows } from "./ModelRows";

export function Collection({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const sections = groupByArmy(searchPosts(posts, query));

  return (
    <>
      <div className="site-bar justify-between">
        <nav aria-label="Armies" className="min-w-0">
          <ArmyLinks />
        </nav>
        <SearchField label="Search" value={query} onChange={setQuery} />
      </div>
      <main className="min-h-screen px-gutter pb-32">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-20 pt-16">
            <h2 className="heading mb-6">{section.label}</h2>
            <ModelRows posts={section.posts} transition="morph" />
          </section>
        ))}
        {sections.length === 0 && (
          <p className="pt-16 text-2xl" role="status">
            No models match “{query}”.{" "}
            <TextButton onClick={() => setQuery("")}>Clear search</TextButton>
          </p>
        )}
      </main>
    </>
  );
}
