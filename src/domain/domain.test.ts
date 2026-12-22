import assert from "node:assert/strict";
import { test } from "node:test";
import {
  justifyRows,
  labelLines,
  paintsInStep,
  primersInStep,
  restOfArmy,
  searchPosts,
  splitBody,
  type ArmyId,
  type Paint,
  type PostSummary,
} from "./index.ts";

function paint(name: string): Paint {
  return {
    name,
    brand: "Army Painter",
    range: null,
    color: "#000000",
    kind: "speed",
  };
}

function post(name: string, army: ArmyId, tags: string[] = []): PostSummary {
  const cover = { name: "1", width: 4, height: 3, src: "", full: "" };
  const maker = "Metal model by Games Workshop";
  return { slug: name, name, title: name, army, maker, tags, cover };
}

test("a recipe step finds its paints in the order they are written", () => {
  const paints = ["Dark Wood", "Grim Black", "Absolution Green"].map(paint);
  const step = "jungle base with absolution green and Dark Wood";
  assert.deepEqual(
    paintsInStep(step, paints).map(({ name }) => name),
    ["Absolution Green", "Dark Wood"],
  );
});

test("a colour word on its own is not taken for a paint", () => {
  assert.deepEqual(paintsInStep("Apply some white", [paint("White")]), []);
});

test("a zenith prime uses the dark can first, then white", () => {
  const names = (step: string, base: "black" | "dark-grey") =>
    primersInStep(step, base).map(({ name }) => name);
  assert.deepEqual(names("Zenith prime", "black"), ["Black", "White"]);
  assert.deepEqual(names("Zenithal priming", "dark-grey"), ["Dark Grey", "White"]);
  assert.deepEqual(names("Prime the base", "black"), []);
});

test("a paint name fills at most two even lines on its label", () => {
  assert.deepEqual(labelLines("Hive Dweller Purple"), ["Hive Dweller", "Purple"]);
  assert.deepEqual(labelLines("Grim Black"), ["Grim", "Black"]);
  assert.deepEqual(labelLines("White"), ["White"]);
});

test("the recipe is split from the story around it", () => {
  const body = "My Trygon.\n\n<RecipeBlock>\n\n1. Prime\n\n</RecipeBlock>\n";
  assert.deepEqual(splitBody(body), { story: "My Trygon.", recipe: "1. Prime" });
  assert.deepEqual(splitBody("My Ogres."), { story: "My Ogres.", recipe: null });
});

test("search needs every word, from its start, across name, army, maker and tags", () => {
  const posts = [
    post("Trygon", "tyranids"),
    post("Lictor", "tyranids", ["elite"]),
    post("Ogres", "blood-bowl", ["elite"]),
  ];
  const names = (query: string) =>
    searchPosts(posts, query).map(({ name }) => name);
  assert.deepEqual(names("TYRANIDS elite"), ["Lictor"]);
  assert.deepEqual(names("games workshop"), ["Trygon", "Lictor", "Ogres"]);
  assert.deepEqual(names("ork"), []);
});

test("the rest of an army starts after the current model and wraps", () => {
  const posts = [
    post("Lictor", "tyranids"),
    post("Ogres", "blood-bowl"),
    post("Trygon", "tyranids"),
    post("Raveners", "tyranids"),
  ];
  assert.deepEqual(
    restOfArmy(posts, "Trygon").map(({ name }) => name),
    ["Raveners", "Lictor"],
  );
});

test("rows keep every photo in order and only a short row leaves a gap", () => {
  const photo = { width: 4, height: 3 };
  const rowLengths = (count: number) =>
    justifyRows(Array.from({ length: count }, () => photo)).map(
      ({ items, slack }) => [items.length, slack > 0],
    );
  assert.deepEqual(rowLengths(7), [[2, false], [2, false], [3, false]]);
  assert.deepEqual(rowLengths(1), [[1, true]]);
  assert.deepEqual(rowLengths(0), []);
  const upright = { width: 9, height: 16, minSpan: 2 };
  assert.deepEqual(
    justifyRows([upright, photo, photo, photo]).map(({ items }) => items.length),
    [2, 2],
  );
});
