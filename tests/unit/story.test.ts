import { describe, expect, it } from "vitest";

import { preisText, STORY } from "@/lib/i18n/story";
import { translations } from "@/lib/i18n";
import { PRODUCTS } from "@/lib/products";

/** Alle Blätter als "pfad.zum.text", auch in Listen. */
function schluessel(wert: unknown, pfad = ""): string[] {
  if (typeof wert === "string") return [pfad];
  return Object.entries(wert as object).flatMap(([k, v]) => schluessel(v, pfad ? `${pfad}.${k}` : k));
}
function texte(wert: unknown): string[] {
  return typeof wert === "string" ? [wert] : Object.values(wert as object).flatMap(texte);
}

const SPRACHEN = ["de", "en", "fr", "es", "it"] as const;

describe("Story-Texte", () => {
  it("genau die fünf Sprachen der Seite", () => {
    expect(Object.keys(STORY).sort()).toEqual([...SPRACHEN].sort());
    expect(Object.keys(STORY).sort()).toEqual(Object.keys(translations).sort());
  });

  for (const sprache of SPRACHEN) {
    it(`${sprache}: gleiche Schlüssel wie Deutsch, nichts leer, kein Platzhalter, kein Gedankenstrich`, () => {
      expect(schluessel(STORY[sprache])).toEqual(schluessel(STORY.de));
      expect(STORY[sprache].szene_auf.schritte).toHaveLength(3);
      expect(STORY[sprache].produkt.punkte).toHaveLength(6);
      for (const t of texte(STORY[sprache])) {
        expect(t.trim()).not.toBe("");
        expect(t).not.toMatch(/[{}]|[–—]/);
      }
    });
  }

  it("Preis kommt aus lib/products.ts, je Sprache richtig geschrieben", () => {
    expect(PRODUCTS.standard.priceNetto).toBe(1999);
    const normal = (s: string) => s.replace(/\u00a0/g, " ");
    expect(SPRACHEN.map((l) => normal(STORY[l].hero.preis))).toEqual([
      "1.999 € zzgl. MwSt.",
      "€1,999 excl. VAT",
      "1 999 € HT",
      "1.999 € sin IVA",
      "1.999 € IVA escl.",
    ]);
    for (const l of SPRACHEN) expect(STORY[l].kauf.text).toContain(preisText(PRODUCTS.standard.priceNetto, l));
    expect(preisText(950, "de")).toBe("950\u00a0€");
  });
});
