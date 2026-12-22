import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getBackdrop, getPost, getSlugs, getSummaries, photoUrl } from "@/boundary";
import { armyLabel, restOfArmy } from "@/domain";
import { BenchPhoto } from "../../components/BenchPhoto";
import { ModelRows } from "../../components/ModelRows";
import { PaintRack } from "../../components/PaintRack";
import { PhotoViewer } from "../../components/PhotoViewer";
import { PostMedia } from "../../components/PostMedia";
import { PostNav } from "../../components/PostNav";
import { Recipe } from "../../components/Recipe";
import { Stage } from "../../components/Stage";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getSlugs().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const { title, maker, cover } = getPost(id);
  const url = photoUrl(id, cover.name, "small");
  return {
    title,
    description: maker,
    openGraph: {
      title,
      description: maker,
      images: [{ url, width: 600, height: 450, alt: title }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: maker,
      images: [url],
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { id } = await params;
  const post = getPost(id);
  const otherPhotos = post.photos.filter((photo) => photo !== post.cover);
  const related = restOfArmy(getSummaries(), id);
  const [next] = related;
  const previous = related.at(-1);
  const neighbours = next && previous ? { next, previous } : null;

  return (
    <>
      <PostNav neighbours={neighbours} />
      <main className="pb-32">
        <PhotoViewer>
          <Stage
            slug={id}
            name={post.name}
            maker={post.maker}
            date={post.date}
            cover={post.cover}
            backdrop={getBackdrop(id)}
          />
          <div className="story">
            <MDXRemote source={post.body.story} />
          </div>
          <div className="px-gutter">
            <PostMedia name={post.name} photos={otherPhotos} videos={post.videos} />
          </div>
        </PhotoViewer>
        <div className="bench">
          {post.paints.length > 0 && <PaintRack groups={post.paints} />}
          {post.body.recipe && (
            <div className="method">
              <Recipe
                source={post.body.recipe}
                groups={post.paints}
                primer={post.primer}
              />
              <BenchPhoto photo={post.cover} />
            </div>
          )}
        </div>
        {related.length > 0 && (
          <section className="px-gutter pt-24">
            <h2 className="heading mb-6">More {armyLabel(post.army)}</h2>
            <ModelRows posts={related} transition="none" limit={1} />
          </section>
        )}
      </main>
    </>
  );
}
