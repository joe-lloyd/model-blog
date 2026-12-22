import { useSyncExternalStore } from "react";

const QUERY_CHANGE = "querychange";

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener(QUERY_CHANGE, update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener(QUERY_CHANGE, update);
  };
}

function readQuery(): string {
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

function writeQuery(query: string) {
  const url = new URL(window.location.href);
  if (query) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  url.hash = "";
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(QUERY_CHANGE));
  window.scrollTo({ top: 0, behavior: "instant" });
}

export function useSearchQuery() {
  const query = useSyncExternalStore(subscribe, readQuery, () => "");
  return [query, writeQuery] as const;
}
