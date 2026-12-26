'use client';

import Image from 'next/image';
import { useStory } from '@/lib/i18n/useStory';
import { useErreicht } from './useErreicht';

// Lage über den Köpfen der drei Kollegen (x 20 bis 50 %), links der Hängelampe.
const BLASEN = [
  { ort: 'left-0 top-[12%] sm:left-[2%] sm:top-[15%]', herkunft: '90%' },
  { ort: 'left-[7%] -top-[3%] sm:left-[9%] sm:-top-[2%]', herkunft: '80%' },
  { ort: 'left-[14%] -top-[18%] sm:left-[23.5%] sm:top-[9%]', herkunft: '70%' },
];

export default function SzeneStart() {
  const s = useStory();
  const [ref, erreicht] = useErreicht<HTMLDivElement>();

  return (
    <section id="problem" className="bg-bg text-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-x-14 gap-y-14 px-6 py-20 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em] md:text-5xl">{s.szene_start.titel}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">{s.szene_start.text}</p>
        </div>
        <div ref={ref} data-da={erreicht} className="relative lg:col-span-8">
          <Image
            src="/images/story/frage.webp"
            alt={s.alt.frage}
            width={1536}
            height={1024}
            sizes="(min-width: 1240px) 780px, (min-width: 1024px) 62vw, 100vw"
            className="h-auto w-full rounded-2xl"
          />
          {/* Die Frage steht schon im Text, die Blasen sind Bild. */}
          <div aria-hidden="true">
            {BLASEN.map(({ ort, herkunft }) => (
              <span
                key={ort}
                style={{ '--herkunft': herkunft } as React.CSSProperties}
                className={`blase absolute ${ort} whitespace-nowrap rounded-2xl bg-white px-2.5 py-1.5 text-[12px] font-medium text-tinte sm:px-4 sm:py-2 sm:text-base`}
              >
                {s.frage}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
