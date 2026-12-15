import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync, readdirSync} from "node:fs";
import {accents, brandPatterns, collectionOf, decorations, imageMime, landscapes, patterns, themes} from "../app/data.ts";

test("Each background has one collection and enough decorations to shuffle", () => {
  const ids = new Set();
  for (const [tab, options] of Object.entries({design:landscapes, pattern:patterns, brand:brandPatterns})) {
    for (const [id, theme] of Object.entries(options)) {
      assert.equal(collectionOf(id), tab);
      assert.equal(themes[id], theme);
      assert.ok(!ids.has(id), id);
      ids.add(id);
      assert.ok(new Set(accents[id]).size >= 2, id);
      for (const decor of accents[id]) assert.ok(Object.hasOwn(decorations, decor), decor);
      if (tab !== "design") assert.equal(imageMime(id), "image/svg+xml");
    }
  }
  assert.deepEqual(ids, new Set(Object.keys(themes)));
});

test("The ten branded SVGs fit the A5 panel, use brand inks and have local references", () => {
  const colors = new Set(["#ffffff", "#fff2e7", "#ffe8d8", "#ffd5c0", "#ffab81",
    "#ff9457", "#ff732d", "#e85f1c", "#ff5b2f", "#f32f2f"]);
  const files = Object.values(brandPatterns).map(theme => theme.src);
  assert.equal(new Set(files).size, 10);
  assert.deepEqual(files.sort(), readdirSync("public/patterns/brand")
    .filter(name => name.endsWith(".svg")).map(name => "/patterns/brand/" + name).sort());
  for (const file of files) {
    const svg = readFileSync("public" + file, "utf8");
    assert.match(svg, /viewBox="0 0 465 888"/, file);
    const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, file);
    for (const [, ref] of svg.matchAll(/(?:href="|url\()([^")]+)/g)) {
      assert.ok(ref.startsWith("#") && ids.includes(ref.slice(1)), file + " " + ref);
    }
    for (const [, ink] of svg.matchAll(/(?:fill|stroke|stop-color)="([^"]+)"/g)) {
      assert.ok(colors.has(ink) || ink === "none" || ink.startsWith("url(#"), file + " " + ink);
    }
  }
});
