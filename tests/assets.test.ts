import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import translations from "../data/translations.json";
import products from "../data/products.json";
test("every reference screen text has English and Spanish translations", async () => {
  const dir = path.join(process.cwd(), "components/screens");
  const keys = new Set<string>();
  for (const file of await readdir(dir)) {
    const source = await readFile(path.join(dir, file), "utf8");
    for (const m of source.matchAll(/ui\.t\(("(?:[^"\\]|\\.)*")\)/g))
      keys.add(JSON.parse(m[1]));
  }
  for (const p of products)
    for (const key of [
      "name",
      "description",
      "profile",
      "ingredients",
      "allergens",
    ] as const)
      keys.add(p[key]);
  for (const k of keys) {
    assert.ok(k in translations, "Missing: " + k);
    const entry = translations[k as keyof typeof translations];
    assert.ok(entry.en && entry.es);
  }
});
test("all shipped images are actual PNGs and no runtime CDN/font dependencies remain", async () => {
  for (const name of await readdir("public/images")) {
    const bytes = await readFile(path.join("public/images", name));
    assert.equal(bytes.subarray(1, 4).toString(), "PNG", name);
  }
  const dirs = ["components/screens", "app"];
  for (const dir of dirs)
    for (const f of await readdir(dir)) {
      if (!/\.(tsx|css)$/.test(f)) continue;
      const source = await readFile(path.join(dir, f), "utf8");
      assert.ok(!source.includes("fonts.googleapis.com"));
      assert.ok(!source.includes("cdn.tailwindcss.com"));
      assert.ok(!source.includes("lh3.googleusercontent.com"));
    }
});
