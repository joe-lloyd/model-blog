"use client";

import Link from "next/link";
import { useRef } from "react";
import { games, matches, type Preview } from "@/domain";
import { Brand, Button, Icon, Picture, Search, Select } from "@/ui";
import { useGalleryLocation } from "./location";
import { Feature } from "./feature";

function ProjectCard({ project }: { project: Preview }) {
  const { id, name, cover, game, count } = project;
  return (
    <Link className="project" href={`/post/${id}`} prefetch={false}>
      <div className="print">
        <Picture photo={cover} alt="" sizes="(max-width: 760px) 46vw, (max-width: 1050px) 33vw, 24vw" />
        {count > 1 && (
          <span aria-label={`${count} photos`}>
            <Icon name="photos" />
            {count}
          </span>
        )}
      </div>
      <h3>{name}</h3>
      <p>{game}</p>
    </Link>
  );
}

function Find({ query, change }: { query: string; change: (text: string) => void }) {
  const field = useRef<HTMLInputElement>(null);
  return (
    <div className="find">
      <Icon name="search" />
      <Search ref={field} value={query} onChange={(event) => change(event.target.value)} />
      {query && (
        <Button
          aria-label="Clear search"
          onClick={() => {
            change("");
            field.current?.focus();
          }}
        >
          <Icon name="close" />
        </Button>
      )}
    </div>
  );
}

type Controls = ReturnType<typeof useGalleryLocation>;

function Tools({ found, controls }: { found: Preview[]; controls: Controls }) {
  const { category, compact, filter, toggle } = controls;
  const options = ["All projects", ...games];
  return (
    <div className="tools">
      <div className="filters">
        {options.map((game) => (
          <Button key={game} aria-pressed={game === category} onClick={() => filter(game)}>
            {game}
            {game === "All projects" && <span>{found.length}</span>}
          </Button>
        ))}
      </div>
      <Select aria-label="Filter projects" value={category} onChange={(event) => filter(event.target.value)}>
        {options.map((game) => (
          <option key={game} value={game}>
            {game} ({found.filter((item) => game === "All projects" || item.game === game).length})
          </option>
        ))}
      </Select>
      <div className="density">
        <Button aria-label="Large grid" aria-pressed={!compact} onClick={() => toggle(false)}>
          <Icon name="grid" />
        </Button>
        <Button aria-label="Compact grid" aria-pressed={compact} onClick={() => toggle(true)}>
          <Icon name="dense" />
        </Button>
      </div>
    </div>
  );
}

type Props = { projects: Preview[]; slides: Preview[] };

export function Gallery({ projects, slides }: Props) {
  const controls = useGalleryLocation();
  const { query, category, compact, change, reset } = controls;
  const found = projects.filter((project) => matches(project, query));
  const results = found.filter((project) => category === "All projects" || project.game === category);
  return (
    <>
      <header className="bar wrap">
        <Brand />
        <Find query={query} change={change} />
      </header>
      <main>
        <h1 className="sr-only">Joe’s Painted Models</h1>
        {!query && <Feature slides={slides} />}
        <section className="wrap collection" aria-label="Project gallery">
          <Tools found={found} controls={controls} />
          <h2 className="sr-only" aria-live="polite">
            {results.length} projects
          </h2>
          <div className={compact ? "projects compact" : "projects"}>
            {results.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          {!results.length && (
            <div className="empty">
              No matching projects
              <Button onClick={reset}>Show all projects</Button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
