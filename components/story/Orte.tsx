'use client';

import Image from 'next/image';
import { useStory } from '@/lib/i18n/useStory';

export default function Orte() {
  const s = useStory();
  const { messe, service } = s.orte;

  return (
    <section id="usecases" className="bg-white text-tinte">
      <div className="mx-auto max-w-[1240px] px-6 py-20">
        <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em] md:text-5xl">{s.orte.titel}</h2>

        <div className="mt-10 grid gap-x-12 gap-y-14 lg:grid-cols-2">
          <article>
            <Image
              src="/images/story/messe.webp"
              alt={s.alt.messe}
              width={1536}
              height={1024}
              sizes="(min-width: 1240px) 572px, (min-width: 1024px) 46vw, 100vw"
              className="h-auto w-full rounded-2xl"
            />
            <h3 className="mt-6 font-heading text-2xl font-bold leading-snug">{messe.titel}</h3>
            <p className="mt-2 leading-relaxed text-grau">{messe.text}</p>
            <p className="mt-3 text-sm leading-relaxed text-grau">{s.orte.hinweis_messe}</p>
          </article>
          <article>
            <Image
              src="/images/story/service.webp"
              alt={s.alt.service}
              width={1536}
              height={1024}
              sizes="(min-width: 1240px) 572px, (min-width: 1024px) 46vw, 100vw"
              className="h-auto w-full rounded-2xl"
            />
            <h3 className="mt-6 font-heading text-2xl font-bold leading-snug">{service.titel}</h3>
            <p className="mt-2 leading-relaxed text-grau">{service.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
