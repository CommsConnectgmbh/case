'use client';

import { useStory } from '@/lib/i18n/useStory';

/** Dunkler Kopf der Unterseiten, damit die Navigation überall auf derselben Fläche beginnt. */
export default function SeitenKopf({ seite }: { seite: 'technik_seite' | 'zubehoer_seite' }) {
  const s = useStory();

  return (
    <header className="bg-bg text-white">
      <div className="mx-auto max-w-[960px] px-6 pb-14 pt-32">
        <h1 className="max-w-[16em] text-balance font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em] md:text-5xl">{s[seite].titel}</h1>
        <p className="mt-5 max-w-[42rem] text-lg leading-relaxed text-white/80">{s[seite].text}</p>
      </div>
    </header>
  );
}
