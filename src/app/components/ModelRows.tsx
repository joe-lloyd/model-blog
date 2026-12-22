import { justifyRows, type PostSummary } from "@/domain";
import { PhotoRow, PhotoRows } from "@/ui";
import { ModelTile } from "./ModelTile";

interface ModelRowsProps {
  posts: PostSummary[];
  transition: "morph" | "none";
  limit?: number;
}

export function ModelRows({ posts, transition, limit }: ModelRowsProps) {
  const sized = posts.map((post) => ({
    post,
    width: post.cover.width,
    height: post.cover.height,
  }));
  return (
    <PhotoRows>
      {justifyRows(sized)
        .slice(0, limit)
        .map(({ items, slack }) => (
          <PhotoRow key={items[0].post.slug} slack={slack}>
            {items.map(({ post }) => (
              <ModelTile key={post.slug} post={post} transition={transition} />
            ))}
          </PhotoRow>
        ))}
    </PhotoRows>
  );
}
