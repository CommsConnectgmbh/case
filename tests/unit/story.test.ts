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

// Feste Liste: ein Schlüssel, der in allen Sprachen zugleich verschwindet, fällt auf.
const SCHLUESSEL = [
  "hero.titel_frage",
  "hero.titel_antwort",
  "hero.text",
  "hero.cta_anfrage",
  "hero.cta_produkt",
  "hero.preis",
  "frage",
  "antwort",
  "szene_start.titel",
  "szene_start.text",
  "szene_auf.titel",
  "szene_auf.schritte.0.titel",
  "szene_auf.schritte.0.text",
  "szene_auf.schritte.1.titel",
  "szene_auf.schritte.1.text",
  "szene_auf.schritte.2.titel",
  "szene_auf.schritte.2.text",
  "szene_laeuft.titel",
  "szene_laeuft.text",
  "orte.titel",
  "orte.messe.titel",
  "orte.messe.text",
  "orte.service.titel",
  "orte.service.text",
  "orte.hinweis_messe",
  "produkt.titel",
  "produkt.text",
  "produkt.punkte.0.titel",
  "produkt.punkte.0.text",
  "produkt.punkte.1.titel",
  "produkt.punkte.1.text",
  "produkt.punkte.2.titel",
  "produkt.punkte.2.text",
  "produkt.punkte.3.titel",
  "produkt.punkte.3.text",
  "produkt.punkte.4.titel",
  "produkt.punkte.4.text",
  "produkt.punkte.5.titel",
  "produkt.punkte.5.text",
  "produkt.link_technik",
  "produkt.link_zubehoer",
  "grenzen.titel",
  "grenzen.text",
  "kauf.titel",
  "kauf.text",
  "kauf.link_beratung",
  "feierabend.titel",
  "feierabend.text",
  "technik_seite.titel",
  "technik_seite.text",
  "technik_seite.meta_titel",
  "technik_seite.meta_beschreibung",
  "zubehoer_seite.titel",
  "zubehoer_seite.text",
  "zubehoer_seite.meta_titel",
  "zubehoer_seite.meta_beschreibung",
  "alt.hero",
  "alt.frage",
  "alt.aufklappen",
  "alt.laeuft",
  "alt.messe",
  "alt.service",
  "alt.feierabend",
];

describe("Story-Texte", () => {
  it("genau die fünf Sprachen der Seite", () => {
    expect(Object.keys(STORY).sort()).toEqual([...SPRACHEN].sort());
    expect(Object.keys(STORY).sort()).toEqual(Object.keys(translations).sort());
  });

  for (const sprache of SPRACHEN) {
    it(`${sprache}: genau die vereinbarten Schlüssel, nichts leer, kein Platzhalter, kein Gedankenstrich`, () => {
      expect(schluessel(STORY[sprache]).sort()).toEqual([...SCHLUESSEL].sort());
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
