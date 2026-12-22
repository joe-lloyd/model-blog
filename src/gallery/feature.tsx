import Link from "next/link";
import { useState } from "react";
import type { Preview } from "@/domain";
import { Button, Icon, Picture } from "@/ui";

export function Feature({ slides }: { slides: Preview[] }) {
  const [index, select] = useState(0);
  const project = slides[index];
  if (!project) return null;
  const { id, cover, name, game, date } = project;
  return (
    <section className="feature" aria-label="Featured projects">
      <div className="feature-art" key={id}>
        <Picture photo={cover} alt="" sizes="(max-width: 720px) 100vw, 70vw" eager />
      </div>
      <div className="wrap">
        <div className="feature-content">
          <Link href={`/post/${id}`} className="feature-link" aria-live="polite">
            <h2>{name}</h2>
            <p>
              {game}
              <span>{date}</span>
            </p>
            <span className="view">
              View project <Icon name="right" />
            </span>
          </Link>
          <div className="slide-controls">
            <Button
              className="circle"
              aria-label="Previous feature"
              onClick={() => select((index + slides.length - 1) % slides.length)}
            >
              <Icon name="left" />
            </Button>
            <Button
              className="circle"
              aria-label="Next feature"
              onClick={() => select((index + 1) % slides.length)}
            >
              <Icon name="right" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
