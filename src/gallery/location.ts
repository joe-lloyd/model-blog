import { useSyncExternalStore } from "react";
import { games } from "@/domain";

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("gallerychange", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("gallerychange", update);
  };
}

export function useGalleryLocation() {
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const category = games.find((game) => game === params.get("game")) ?? "All projects";
  function update(values: Record<string, string>) {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, "", url);
    window.dispatchEvent(new Event("gallerychange"));
  }
  return {
    query: params.get("q") ?? "",
    category,
    compact: params.get("grid") === "compact",
    change: (q: string) => update({ q }),
    filter: (game: string) => update({ game: game === "All projects" ? "" : game }),
    toggle: (compact: boolean) => update({ grid: compact ? "compact" : "" }),
    reset: () => update({ game: "", q: "" }),
  };
}
