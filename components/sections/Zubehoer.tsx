'use client';

import Image from 'next/image';
import AddonCard from '@/components/ui/AddonCard';
import MarkenHinweis from '@/components/ui/MarkenHinweis';
import Tabelle from '@/components/ui/Tabelle';
import { useTranslation } from '@/lib/i18n';
import { ADDONS } from '@/lib/products';
import { LIEFERUMFANG } from '@/lib/technik-daten';

export default function Zubehoer() {
  const t = useTranslation();

  return (
    <>
      <section lang="de" className="bg-white text-tinte">
        <div className="mx-auto grid max-w-[960px] items-center gap-x-12 gap-y-8 px-6 py-16 lg:grid-cols-[2fr_3fr]">
          <Image
            src="/images/lieferumfang.jpg"
            alt="5G Case geöffnet mit Staufach: Anschlusskabel, 30-m-Netzwerkkabel und Schnellstart-Anleitung"
            width={1086}
            height={1448}
            sizes="(min-width: 1024px) 360px, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5]"
          />
          <Tabelle titel={LIEFERUMFANG.category} zeilen={LIEFERUMFANG.rows} />
        </div>
      </section>

      <section className="bg-hell text-tinte">
        <div className="mx-auto max-w-[960px] px-6 py-16">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em]">{t.shop.addonsTitle}</h2>
          <ul className="mt-8 divide-y divide-tinte/10 border-y border-tinte/10">
            {[ADDONS.einhellKit, ...ADDONS.adapters].map((a) => (
              <li key={a.id}>
                <AddonCard {...a} />
              </li>
            ))}
          </ul>
          <p lang="de" className="mb-4 mt-8 text-sm leading-relaxed text-grau">
            Akkubetrieb möglich – Akku und Markenadapter nicht im Lieferumfang enthalten.
          </p>
          <MarkenHinweis />
        </div>
      </section>
    </>
  );
}
