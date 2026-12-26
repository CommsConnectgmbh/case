'use client';

import { getImageProps } from 'next/image';
import { useStory } from '@/lib/i18n/useStory';

// Breites Bild wie die Tailwind-Variante "quer" (tailwind.config.ts), sonst das hohe.
// <picture> statt zweier next/image, damit der Browser nur eines davon lädt.
const breit = getImageProps({ src: '/images/story/hero-breit.webp', alt: '', width: 1536, height: 1024, sizes: '100vw', priority: true }).props;
const hoch = getImageProps({ src: '/images/story/hero-hoch.webp', alt: '', width: 1024, height: 1536, sizes: '(max-width: 640px) 145vw, 100vw', priority: true }).props;

export default function Hero() {
  const s = useStory();

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-[#2A2F3A] pb-[430px] pt-24 tablet-hoch:min-h-[100svh] tablet-hoch:pb-[56svh] quer:flex quer:min-h-[min(100svh,1080px)] quer:items-start quer:pb-16 quer:pt-[clamp(5.5rem,17svh,11rem)]"
    >
      <picture>
        <source media="(min-width: 1024px), (min-width: 640px) and (orientation: landscape)" srcSet={breit.srcSet} sizes={breit.sizes} />
        <img
          {...hoch}
          alt={s.alt.hero}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-bottom quer:object-[80%_30%]"
        />
      </picture>

      <div className="mx-auto w-full max-w-[1240px] px-6">
        <div className="max-w-[600px] lg:max-w-[52%] xl:max-w-[640px]">
          <h1 className="font-heading text-[clamp(2.1rem,10vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white quer:text-[clamp(2.25rem,5vw,4.75rem)]">
            <span className="block">{s.hero.titel_frage}</span>{' '}
            <span className="hero-antwort block">{s.hero.titel_antwort}</span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-white/85 quer:text-lg">{s.hero.text}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#kontakt" className="knopf knopf-haupt px-5 sm:px-6">{s.hero.cta_anfrage}</a>
            <a href="#features" className="textlink text-white">{s.hero.cta_produkt}</a>
          </div>
          <p className="mt-3 text-[15px] text-white/85">{s.hero.preis}</p>
        </div>
      </div>
    </section>
  );
}
