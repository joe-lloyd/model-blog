export const ARMIES = [
  { id: "tyranids", label: "Tyranids" },
  { id: "blood-bowl", label: "Blood Bowl" },
  { id: "dark-elves", label: "Dark Elves" },
  { id: "orks-and-chaos", label: "Orks and Chaos" },
] as const;

export type ArmyId = (typeof ARMIES)[number]["id"];

export interface Photo {
  name: string;
  width: number;
  height: number;
  src: string;
  full: string;
}

export interface Backdrop {
  left: string[];
  right: string[];
}

export interface Video {
  name: string;
  width: number;
  height: number;
  source: string;
  poster: string;
}

export interface PostSummary {
  slug: string;
  name: string;
  title: string;
  army: ArmyId;
  maker: string;
  tags: string[];
  cover: Photo;
}

interface Army {
  id: ArmyId;
  label: string;
}

export interface ArmySection extends Army {
  posts: PostSummary[];
}

export function armyLabel(id: ArmyId): string {
  return ARMIES.find((army) => army.id === id)?.label ?? id;
}

export function groupByArmy(posts: PostSummary[]): ArmySection[] {
  return ARMIES.map((army) => ({
    ...army,
    posts: posts.filter((post) => post.army === army.id),
  })).filter((section) => section.posts.length > 0);
}

function toWords(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

export function searchPosts(
  posts: PostSummary[],
  query: string,
): PostSummary[] {
  const terms = toWords(query);
  return posts.filter((post) => {
    const { name, title, army, maker, tags } = post;
    const words = toWords(
      [name, title, armyLabel(army), maker, ...tags].join(" "),
    );
    return terms.every((term) => words.some((word) => word.startsWith(term)));
  });
}

export function restOfArmy(
  posts: PostSummary[],
  slug: string,
): PostSummary[] {
  const current = posts.find((post) => post.slug === slug);
  const army = posts.filter((post) => post.army === current?.army);
  const start = army.findIndex((post) => post.slug === slug) + 1;
  return [...army.slice(start), ...army.slice(0, start - 1)];
}
