import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FAQS } from '@/components/sections/faq-data';
import { articles } from '@/lib/ratgeber';

// Vorgabe vom 25.12.2026: Der Koffer ist ein Kaufgerät, Miete gibt es nur
// optional auf Anfrage. Mietpreise und Mietkonditionen gehören nicht auf die Seite.
const WURZEL = join(__dirname, '../..');
const MIETE = /miet|\brent(s|al|als|ed|ing)?\b|\blocation\b|\blouer\b|alquil/i;
const BETRAG = /\d\s*(€|&euro;|euro\b|eur\b)|(€|&euro;)\s*\d/i;
const ZEITRAUM = /(pro|je|am|\/)\s*(tag|woche|monat|einsatz)\b|tagespreis|monatspreis|wochenpreis/i;
const KONDITION = /mietpreis|mietkosten|mietgebühr|mietdauer|mindestmiet|anrechenbar|angerechnet|miete (startet|beginnt|ab)\b/i;

const saetze = (text: string) => text.split(/(?<=[.!?])\s+|\n/);
/** Mietpreis: Betrag je Zeitraum neben Miete, auch über zwei Sätze verteilt, oder eine Mietkondition. */
function mietpreise(text: string): string[] {
  const s = saetze(text);
  return s.filter((satz, i) => {
    if (KONDITION.test(satz)) return true;
    const umfeld = [s[i - 1], satz, s[i + 1]].filter(Boolean).join(' ');
    if (!MIETE.test(umfeld) || !BETRAG.test(satz)) return false;
    return MIETE.test(satz) || ZEITRAUM.test(satz);
  });
}

function dateien(ordner: string): string[] {
  return readdirSync(join(WURZEL, ordner), { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && /\.(tsx?|mjs|json|txt|md)$/.test(e.name))
    .map((e) => join(e.parentPath, e.name));
}

describe('Miete nur optional auf Anfrage', () => {
  it('die Prüfung erkennt Mietpreise und lässt andere Preise zu', () => {
    for (const falsch of [
      'Miete startet bei 49 € pro Tag bzw. 690 € pro Monat.',
      'Du kannst den Koffer mieten. Der Preis liegt bei 49 € pro Tag.',
      'Mietpreise sinken ab 4 Wochen.',
      'Kauf nach Miete ist anrechenbar.',
      'Rent it for 49 € a day.',
    ]) expect(mietpreise(falsch), falsch).not.toEqual([]);
    for (const richtig of [
      'Der 5G Case Standard kostet 1.999 € netto. Miete gibt es nur optional auf Anfrage.',
      'Das Upgrade kostet 20 € pro Tag.',
    ]) expect(mietpreise(richtig), richtig).toEqual([]);
  });

  it('kein Quelltext der Website nennt Mietpreise oder Mietkonditionen', () => {
    const alle = ['app', 'components', 'lib', 'public'].flatMap(dateien);
    expect(alle.length).toBeGreaterThan(50);
    const funde = alle.flatMap((d) => mietpreise(readFileSync(d, 'utf8')).map((s) => `${d}: ${s.trim().slice(0, 160)}`));
    expect(funde).toEqual([]);
  });

  it('die Preisfrage nennt Kaufpreis und Miete nur auf Anfrage', () => {
    const frage = FAQS.filter((f) => MIETE.test(f.q + f.a));
    expect(frage).toHaveLength(1);
    expect(frage[0].a).toContain('1.999 € netto');
    expect(frage[0].a).toContain('Miete gibt es nur optional auf Anfrage');
  });

  it('jeder Ratgeber, der eine Miete anspricht, nennt sie nur auf Anfrage', () => {
    // „vermieten“ und „Vermieter“ meinen Partner, Links tragen nur den Artikeltitel.
    const angebot = /\b(miete|mieten|mietest|mietet)\b/i;
    const betroffen = articles.filter((a) =>
      angebot.test([a.title, a.metaDescription, a.teaser, a.lead, ...a.sections.flatMap((s) => [s.h2, ...s.p, ...(s.bullets ?? [])]), ...a.faq.flatMap((f) => [f.q, f.a])].join(' ').replace(/\[[^\]]*\]\([^)]*\)/g, '')),
    );
    expect(betroffen.map((a) => a.slug)).toContain('5g-koffer-mieten-oder-kaufen');
    for (const a of betroffen) expect(JSON.stringify(a), a.slug).toMatch(/optional auf Anfrage/);
  });
});
