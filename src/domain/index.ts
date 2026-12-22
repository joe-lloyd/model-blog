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

export const games = ["Warhammer 40K", "Blood Bowl", "Fantasy", "One Page Rules"];

export function gameFor(id: string) {
  if (id.startsWith("40k-")) return "Warhammer 40K";
  if (id.startsWith("bloodbowl-")) return "Blood Bowl";
  if (id.startsWith("opr-")) return "One Page Rules";
  return "Fantasy";
}

function normalize(text: string) {
  return text.toLowerCase().replaceAll(/[^a-z0-9]/g, "");
}

export function matches(project: Preview, query: string) {
  const values = [project.name, project.title, project.game, project.id, ...project.tags];
  const index = values.map(normalize).join(" ");
  return query.split(/\s+/).every(word => index.includes(normalize(word)));
}
