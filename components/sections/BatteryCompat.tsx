'use client';

import Image from 'next/image';
import Link from 'next/link';
import MarkenHinweis from '@/components/ui/MarkenHinweis';
import { useTranslation } from '@/lib/i18n';

const MARKEN = ['Bosch Professional', 'Dewalt', 'Milwaukee', 'Makita', 'Festool', 'Metabo CAS', 'Einhell', 'Hikoki', 'Fein'];

export default function BatteryCompat() {
  const t = useTranslation();

  return (
    <section className="bg-hell text-tinte">
      <div className="mx-auto max-w-[960px] px-6 py-16">
        <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-2">
          <Image
            src="/images/akku-staufach.jpg"
            alt="Staufach des 5G Case mit einem 18-V-Werkzeugakku, aufgesteckt auf einen Brennenstuhl MULTI Adapter (Akku und Adapter nicht im Lieferumfang)"
            width={1495}
            height={1052}
            sizes="(min-width: 1024px) 456px, 100vw"
            className="h-auto w-full rounded-2xl"
          />
          <div>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em]">{t.batteryCompat.headline}</h2>
            <p className="mt-3 leading-relaxed text-grau">{t.batteryCompat.subline}</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-medium">
              {MARKEN.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-grau">{t.batteryCompat.note}</p>
            <Link href="/zubehoer" className="textlink mt-2">{t.batteryCompat.ctaButton}</Link>
          </div>
        </div>
        <div className="mt-10">
          <MarkenHinweis />
        </div>
      </div>
    </section>
  );
}
