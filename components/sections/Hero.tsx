'use client';

import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

export default function Hero() {
  const h = useTranslation().hero;

  return (
    <section
      id="hero"
      className="mx-auto grid max-w-7xl items-center gap-7 px-5 pb-12 pt-20 sm:px-6 sm:pt-24 md:grid-cols-[1.45fr_1fr] md:gap-10 md:pb-20 lg:gap-16 lg:pt-28"
    >
      <div className="min-w-0">
        <p className="mb-3 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.12em] text-cta md:mb-6">
          <span aria-hidden className="h-px w-9 bg-current" />
          {h.eyebrow}
        </p>
        <h1 className="font-heading text-[clamp(2rem,11vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.05em] text-white md:text-[clamp(2.5rem,5.9vw,5.5rem)]">
          {h.headlineLine1}
          <span className="block text-white/65">{h.headlineLine2}</span>
        </h1>
        <p className="mt-4 max-w-[46ch] text-pretty text-[15px] leading-relaxed text-white/80 sm:text-lg lg:mt-7 lg:text-xl lg:leading-relaxed">
          {h.subhead ?? h.subline}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 min-[350px]:gap-x-5 sm:mt-8 sm:gap-x-8">
          <a
            href="#kontakt"
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-cta px-3 text-sm font-semibold text-bg transition-colors hover:bg-white sm:px-6 sm:py-4 sm:text-base"
          >
            {h.ctaDemo ?? h.ctaBuy}
            <ArrowUpRight size={17} className="hidden min-[350px]:block" aria-hidden />
          </a>
          <a
            href="#technik"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium underline decoration-white/35 underline-offset-[6px] transition-colors hover:text-cta sm:text-base"
          >
            {h.ctaDatasheet ?? h.ctaMore}
            <ArrowDownRight size={16} aria-hidden />
          </a>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[27rem]">
        <a href="#features" className="block">
          <Image
            src="/images/case-offen.webp"
            alt={h.imageAlt}
            width={1086}
            height={1448}
            sizes="(min-width: 1200px) 432px, (min-width: 768px) 38vw, (min-width: 480px) 432px, 100vw"
            priority
            className="h-auto w-full rounded-md"
          />
        </a>
        <a
          href="#launch"
          className="inline-flex min-h-12 items-center gap-2 text-sm text-white/80 transition-colors hover:text-cta"
        >
          <Play size={14} className="fill-current text-cta" aria-hidden />
          {h.film}
        </a>
      </div>
    </section>
  );
}
