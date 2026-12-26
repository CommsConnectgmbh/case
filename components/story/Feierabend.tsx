'use client';

import Image from 'next/image';
import { useStory } from '@/lib/i18n/useStory';

export default function Feierabend() {
  const s = useStory();

  return (
    <section className="relative isolate overflow-hidden bg-[#2A2F3A] text-white">
      <Image
        src="/images/story/feierabend.webp"
        alt={s.alt.feierabend}
        width={1536}
        height={1024}
        sizes="(min-width: 640px) 900px, 100vw"
        className="aspect-[4/3] w-full object-cover object-[75%_50%] sm:absolute sm:inset-y-0 sm:right-0 sm:-z-10 sm:aspect-[3/2] sm:h-full sm:w-auto sm:max-w-none sm:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
      />
      <div className="mx-auto flex max-w-[1240px] items-center px-6 pb-16 pt-10 sm:min-h-[560px] sm:py-20">
        <div className="sm:max-w-[44%]">
          <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em] md:text-5xl">{s.feierabend.titel}</h2>
          <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-white/85">{s.feierabend.text}</p>
          <a href="#kontakt" className="knopf knopf-haupt mt-8">{s.hero.cta_anfrage}</a>
        </div>
      </div>
    </section>
  );
}
