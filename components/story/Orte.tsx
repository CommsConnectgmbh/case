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

        <div className="mt-10 grid gap-x-16 gap-y-16 lg:grid-cols-12">
          {/* Messe: großes Bild, Text darunter in zwei Spalten */}
          <article className="lg:col-span-7">
            <Image
              src="/images/story/messe.webp"
              alt={s.alt.messe}
              width={1536}
              height={1024}
              sizes="(min-width: 1240px) 670px, (min-width: 1024px) 55vw, 100vw"
              className="h-auto w-full rounded-2xl"
            />
            <div className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              <div>
                <h3 className="font-heading text-2xl font-bold leading-snug">{messe.titel}</h3>
                <p className="mt-2 leading-relaxed text-grau">{messe.text}</p>
              </div>
              <p className="text-sm leading-relaxed text-grau sm:pt-1.5">{s.orte.hinweis_messe}</p>
            </div>
          </article>

          {/* Service: schmaler, Text zuerst, Bild im Hochformat-Ausschnitt */}
          <article className="flex flex-col gap-6 lg:col-span-5">
            <div className="border-l-2 border-griff pl-5">
              <h3 className="font-heading text-2xl font-bold leading-snug">{service.titel}</h3>
              <p className="mt-2 leading-relaxed text-grau">{service.text}</p>
            </div>
            <Image
              src="/images/story/service.webp"
              alt={s.alt.service}
              width={1536}
              height={1024}
              sizes="(min-width: 1240px) 640px, (min-width: 1024px) 52vw, 100vw"
              className="aspect-[3/2] w-full flex-1 rounded-2xl object-cover lg:aspect-auto lg:h-0 lg:min-h-[380px]"
            />
          </article>
        </div>
      </div>
    </section>
  );
}
