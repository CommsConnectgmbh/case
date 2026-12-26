'use client';

import Image from 'next/image';
import { useStory } from '@/lib/i18n/useStory';

export default function SzeneLaeuft() {
  const s = useStory();

  return (
    <section className="overflow-hidden bg-hell pb-20 text-tinte">
      {/* Das Bild läuft bis an den rechten Rand, der Text hält die Kante der übrigen Abschnitte. */}
      <div className="grid items-end gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:pl-[max(1.5rem,calc((100vw-1240px)/2+1.5rem))]">
        <Image
          src="/images/story/laeuft.webp"
          alt={s.alt.laeuft}
          width={1536}
          height={1024}
          sizes="(min-width: 1024px) 65vw, 100vw"
          className="aspect-[3/2] max-h-[640px] w-full object-cover object-[50%_35%] lg:order-last lg:rounded-l-2xl"
        />
        <div className="px-6 lg:px-0 lg:pb-6">
          <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em]">{s.szene_laeuft.titel}</h2>
          <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-grau">{s.szene_laeuft.text}</p>
        </div>
      </div>
    </section>
  );
}
