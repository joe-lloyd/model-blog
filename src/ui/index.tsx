import Link from "next/link";
import type { ComponentProps } from "react";

export function Button(props: ComponentProps<"button">) {
  return <button type="button" {...props} />;
}

export function Search(props: ComponentProps<"input">) {
  return <input type="search" aria-label="Search projects" placeholder="Search projects" {...props} />;
}

const paths = {
  search: "M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  close: "M6 6l12 12M6 18 18 6",
  zoom: "M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M7 10h6m-3-3v6",
  play: "M7 4v16l13-8Z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  dense:
    "M4 4h2v2H4zM11 4h2v2h-2zM18 4h2v2h-2zM4 11h2v2H4zM11 11h2v2h-2zM18 11h2v2h-2zM4 18h2v2H4zM11 18h2v2h-2zM18 18h2v2h-2z",
  photos: "M7 3h14v14H7zM3 7v14h14",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand">
      <svg width="36" height="40" viewBox="0 0 36 40" aria-hidden="true" fill="currentColor">
        <path d="M1 22V10L13 3l2 5-9 5v6zm34 0V10L23 3l-2 5 9 5v6zM14 1h8l-2 9 8 5v4l-10 4-10-4v-4l8-5z" />
        <path d="m2 24 5-3 7 5 2-1v13l-6-4v-5l-3-2v5l-5-3zm32 0-5-3-7 5-2-1v13l6-4v-5l3-2v5l5-3z" />
      </svg>
      Joe’s Minis
    </Link>
  );
}
export { Picture } from "./picture";

export function Select(props: ComponentProps<"select">) {
  return <select {...props} />;
}
