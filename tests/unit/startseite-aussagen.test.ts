import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import sitemap from "@/app/sitemap";

const ROOT = join(__dirname, "../..");

function quelldateien(ordner: string): string[] {
  return readdirSync(join(ROOT, ordner)).flatMap((name) => {
    const rel = join(ordner, name);
    if (statSync(join(ROOT, rel)).isDirectory()) return quelldateien(rel);
    return /\.(ts|tsx|mdx?)$/.test(name) ? [rel] : [];
  });
}

// Der Koffer braucht Mobilfunk oder einen angeschlossenen Uplink. Die frühere
// Aussage, Wartung gehe "ohne Abhängigkeit vom lokalen Mobilfunknetz", war falsch.
const FALSCH = [
  /ohne\s+Abhängigkeit\s+vom\s+(lokalen\s+)?Mobilfunk/i,
  /without\s+relying\s+on\s+(the\s+)?(local\s+)?(mobile|cellular)/i,
  /sans\s+dépendre\s+du\s+réseau\s+mobile/i,
  /sin\s+depender\s+de\s+la\s+red\s+móvil/i,
  /senza\s+dipendere\s+dalla\s+rete\s+mobile/i,
];

describe("Falsche Mobilfunk-Aussage", () => {
  for (const muster of FALSCH) {
    it(`kommt nirgends vor: ${muster.source}`, () => {
      const treffer = ["app", "components", "lib"]
        .flatMap(quelldateien)
        .filter((datei) => muster.test(readFileSync(join(ROOT, datei), "utf8")));
      expect(treffer).toEqual([]);
    });
  }
});

describe("Unterseiten", () => {
  it("/technik und /zubehoer stehen je einmal in der Sitemap", () => {
    const pfade = sitemap().map((e) => new URL(e.url).pathname);
    expect(pfade.filter((p) => p === "/technik")).toHaveLength(1);
    expect(pfade.filter((p) => p === "/zubehoer")).toHaveLength(1);
  });
});
