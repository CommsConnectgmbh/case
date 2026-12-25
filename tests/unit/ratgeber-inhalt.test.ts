import { describe, expect, it } from 'vitest';
import { zerlegeAbsatz } from '@/lib/absatz-links';
import { PRODUCTS } from '@/lib/products';
import { articles } from '@/lib/ratgeber';

const slugs = articles.map((a) => a.slug);
const absaetze = (a: (typeof articles)[number]) => a.sections.flatMap((s) => s.p);

describe('Links in Ratgeber-Absätzen', () => {
  it('zerlegt interne und https-Links', () => {
    expect(zerlegeAbsatz('Siehe [A](/ratgeber/a) und [B](https://b.de/x).')).toEqual([
      { text: 'Siehe ' },
      { text: 'A', href: '/ratgeber/a' },
      { text: ' und ' },
      { text: 'B', href: 'https://b.de/x' },
      { text: '.' },
    ]);
    expect(zerlegeAbsatz('ohne Link')).toEqual([{ text: 'ohne Link' }]);
  });

  it('macht aus unsicheren Zielen keinen Link', () => {
    for (const ziel of ['javascript:alert(1)', 'http://a.de', '//a.de']) {
      expect(zerlegeAbsatz(`[x](${ziel})`).some((t) => t.href)).toBe(false);
    }
  });

  it('interne Ziele existieren, kein Artikel verlinkt sich selbst', () => {
    for (const a of articles) {
      for (const { href } of absaetze(a).flatMap(zerlegeAbsatz)) {
        if (!href?.startsWith('/')) continue;
        if (['/#faq', '/#kontakt', '/partner'].includes(href)) continue;
        expect(slugs.map((s) => `/ratgeber/${s}`), `${a.slug} -> ${href}`).toContain(href);
        expect(href).not.toBe(`/ratgeber/${a.slug}`);
      }
    }
  });

  it('Link-Schreibweise steht nur in Absätzen, sonst wäre sie als Text sichtbar', () => {
    for (const a of articles) {
      const rest = [a.title, a.lead, a.teaser, a.metaDescription, ...a.sections.flatMap((s) => [s.h2, ...(s.bullets ?? [])]), ...a.faq.flatMap((f) => [f.q, f.a])];
      for (const text of rest) expect(text, a.slug).not.toMatch(/\]\(/);
      for (const teil of absaetze(a).flatMap(zerlegeAbsatz)) expect(teil.text, a.slug).not.toMatch(/\]\(/);
    }
  });
});

describe('Weiterlesen', () => {
  it('nennt je Artikel drei verschiedene andere Artikel, und jeder wird mindestens einmal genannt', () => {
    for (const a of articles) {
      expect(new Set(a.related).size, a.slug).toBe(3);
      expect(a.related, a.slug).not.toContain(a.slug);
      for (const r of a.related) expect(slugs, a.slug).toContain(r);
    }
    expect(new Set(articles.flatMap((a) => a.related))).toEqual(new Set(slugs));
  });
});

describe('Kabellänge', () => {
  it('ist in allen Ratgebern dieselbe wie in den Produktdaten', () => {
    const soll = PRODUCTS.standard.features.join(' ').match(/(\d+) m Cat6/)![1];
    const gefunden = articles.flatMap((a) =>
      [...absaetze(a), ...a.faq.map((f) => f.a)].flatMap((t) =>
        [...t.matchAll(/(\d+)[ -]m(?![A-Za-zäöüß])/g)].map((m) => `${a.slug}: ${m[1]}`),
      ),
    );
    expect(gefunden.length).toBeGreaterThan(0);
    for (const g of gefunden) expect(g).toMatch(new RegExp(`: ${soll}$`));
  });
});
