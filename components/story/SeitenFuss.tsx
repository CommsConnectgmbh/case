'use client';

import Link from 'next/link';
import TuerLink from '@/components/ui/TuerLink';
import { useStory } from '@/lib/i18n/useStory';

/** Abschluss der Unterseiten: Anfrage und der Weg zur jeweils anderen Seite. */
export default function SeitenFuss({ weiter }: { weiter: 'technik' | 'zubehoer' }) {
  const s = useStory();

  return (
    <div className="bg-bg text-white">
      <div className="mx-auto flex max-w-[960px] flex-wrap items-center gap-x-8 gap-y-2 px-6 py-14">
        <TuerLink ziel="kontakt" className="knopf knopf-haupt">{s.hero.cta_anfrage}</TuerLink>
        <Link href={`/${weiter}`} className="textlink">{weiter === 'technik' ? s.produkt.link_technik : s.produkt.link_zubehoer}</Link>
      </div>
    </div>
  );
}
