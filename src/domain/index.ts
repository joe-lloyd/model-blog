export type Photo = {
  kind: "photo";
  path: string;
  width: number;
  height: number;
};

export type Video = {
  kind: "video";
  path: string;
};

export type Preview = {
  id: string;
  title: string;
  name: string;
  game: string;
  date: string;
  tags: string[];
  cover: Photo;
  count: number;
};

const systems = {
  "40k": "Warhammer 40K",
  bloodbowl: "Blood Bowl",
  fantasy: "Fantasy",
  opr: "One Page Rules",
};

export const games = Object.values(systems);

export function gameFor(id: string) {
  return Object.entries(systems).find(([key]) => id.startsWith(key + "-"))?.[1] ?? "Other";
}

function normalize(text: string) {
  return text.toLowerCase().replaceAll(/[^a-z0-9]/g, "");
}

export function matches(project: Preview, query: string) {
  const values = [project.name, project.title, project.game, project.id, ...project.tags];
  const index = values.map(normalize).join(" ");
  return query.split(/\s+/).every((word) => index.includes(normalize(word)));
}
