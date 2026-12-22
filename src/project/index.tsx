import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { projectById } from "@/boundary";
import { Brand, Icon } from "@/ui";
import { Media } from "./media";

type Project = ReturnType<typeof projectById>;

function RecipeBlock({ children }: { children: React.ReactNode }) {
  return <section className="recipe">{children}</section>;
}

function Palette({ palette }: Pick<Project, "palette">) {
  if (!palette.length) return null;
  return (
    <section className="palette">
      <h2>Paints used</h2>
      {palette.map(({ method, paints }) => (
        <section key={method}>
          <h3>{method}</h3>
          <ul>
            {paints.map((paint) => (
              <li key={paint.name}>
                <span style={{ backgroundColor: paint.color }} />
                <div>
                  {paint.name}
                  <small>{paint.brand}</small>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

type Props = { project: Project; next: string; previous: string };

export function ProjectView({ project, next, previous }: Props) {
  const { preview, content, description, photos, videos, palette } = project;
  const { cover, title, date, name } = preview;
  return (
    <div className="wrap">
      <header className="bar">
        <Brand />
        <nav className="navigation">
          <Link href="/">Gallery</Link>
          <Link className="circle" href={previous} aria-label="Previous project">
            <Icon name="left" />
          </Link>
          <Link className="circle" href={next} aria-label="Next project">
            <Icon name="right" />
          </Link>
        </nav>
      </header>
      <main className="spread">
        <Media photos={[cover, ...photos.filter((photo) => photo !== cover)]} videos={videos} name={name} />
        <article>
          <h1>{title}</h1>
          <p className="date">{date}</p>
          <p className="description">{description}</p>
          <MDXRemote source={content} components={{ RecipeBlock }} />
          <Palette palette={palette} />
        </article>
      </main>
    </div>
  );
}
