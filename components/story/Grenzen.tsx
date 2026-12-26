'use client';

import { useStory } from '@/lib/i18n/useStory';

export default function Grenzen() {
  const s = useStory();

  return (
    <section className="border-t border-tinte/10 bg-hell text-tinte">
      <div className="mx-auto grid max-w-[1240px] gap-x-16 gap-y-3 px-6 py-12 lg:grid-cols-12">
        <h2 className="font-heading text-2xl font-bold leading-snug lg:col-span-4">{s.grenzen.titel}</h2>
        <p className="max-w-[44rem] leading-relaxed text-grau lg:col-span-8">{s.grenzen.text}</p>
      </div>
    </section>
  );
}
