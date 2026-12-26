'use client';

import Image from 'next/image';
import { useStory } from '@/lib/i18n/useStory';

export default function SzeneLaeuft() {
  const s = useStory();

  return (
    <section className="bg-hell pb-20 text-tinte lg:pb-24">
      <div className="mx-auto max-w-[1240px] lg:px-6">
        <Image
          src="/images/story/laeuft.webp"
          alt={s.alt.laeuft}
          width={1536}
          height={1024}
          sizes="(min-width: 1240px) 1192px, 100vw"
          className="aspect-[3/2] w-full object-cover sm:aspect-[2/1] lg:aspect-[9/4] lg:rounded-2xl"
        />
        <div className="grid gap-x-16 gap-y-4 px-6 pt-10 lg:grid-cols-2 lg:px-0">
          <h2 className="max-w-[14em] text-balance font-heading text-3xl font-bold leading-[1.1] tracking-[-0.02em] md:text-4xl">{s.szene_laeuft.titel}</h2>
          <p className="max-w-[36rem] text-lg leading-relaxed text-grau">{s.szene_laeuft.text}</p>
        </div>
      </div>
    </section>
  );
}
