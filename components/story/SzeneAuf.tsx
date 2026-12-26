'use client';

import Image from 'next/image';
import { useStory } from '@/lib/i18n/useStory';
import { useErreicht } from './useErreicht';

/** Kernmoment: Die Lampe geht an, der Abschnitt wechselt von dunkel zu hell. */
export default function SzeneAuf() {
  const s = useStory();
  const [ref, erreicht] = useErreicht<HTMLElement>('48%');

  return (
    <section ref={ref} data-da={erreicht} className="licht relative isolate overflow-hidden bg-bg">
      <div aria-hidden="true" className="licht-tag absolute inset-0 -z-10 bg-hell" />
      <div className="mx-auto grid max-w-[1240px] items-center gap-x-16 gap-y-10 px-6 py-20 lg:grid-cols-12 lg:py-24">
        <div className="relative lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/images/story/aufklappen.webp"
              alt={s.alt.aufklappen}
              width={1536}
              height={1024}
              sizes="(min-width: 1240px) 680px, (min-width: 1024px) 55vw, 100vw"
              className="h-auto w-full"
            />
            <div aria-hidden="true" className="licht-nacht absolute inset-0 bg-bg" />
            {/* Schein der grünen Lampe an ihrer Stelle im Bild (59,5 % / 62,2 %) */}
            <div aria-hidden="true" className="absolute left-[59.5%] top-[62.2%] h-0 w-0">
              <div className="licht-schein -ml-16 -mt-16 h-32 w-32 bg-[radial-gradient(circle,rgba(120,255,140,0.75)_0%,rgba(60,220,90,0.35)_22%,transparent_65%)]" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-5">
          <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em] md:text-5xl">{s.szene_auf.titel}</h2>
          <ol className="mt-8">
            {s.szene_auf.schritte.map((schritt, i, alle) => (
              <li key={i} className="relative pb-8 pl-16 last:pb-0">
                {i < alle.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-5 top-10 w-0.5 -translate-x-1/2 bg-griff" />}
                <span aria-hidden="true" className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-griff font-heading text-lg font-bold tabular-nums">
                  {i + 1}
                </span>
                <h3 className="font-heading text-xl font-bold leading-10">{schritt.titel}</h3>
                <p className="mt-1 leading-relaxed opacity-80">{schritt.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
