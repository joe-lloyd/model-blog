import type { Metadata } from "next";
import { projectById, projects } from "@/boundary";
import { ProjectView } from "@/project";
import "./project.css";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ preview }) => ({ id: preview.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const {
    description,
    preview: { title, cover },
  } = projectById(id);
  const url = cover.path + "-small.webp";
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url, width: 600, height: 450, alt: title }],
      type: "article",
    },
    twitter: { card: "summary_large_image", title, description, images: [url] },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const project = projectById(id);
  const index = projects.indexOf(project);
  function neighbor(step: number) {
    const adjacent = projects[(index + step + projects.length) % projects.length];
    return adjacent ? `/post/${adjacent.preview.id}` : "/";
  }
  return <ProjectView project={project} previous={neighbor(-1)} next={neighbor(1)} />;
}
