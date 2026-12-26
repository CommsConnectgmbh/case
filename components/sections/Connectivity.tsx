'use client';

import { useTranslation } from '@/lib/i18n';

// Position des Starlink-Eintrags in t.connectivity.features (in allen Sprachen gleich).
const STARLINK = 2;

export default function Connectivity() {
  const t = useTranslation();

  return (
    <section className="bg-hell text-tinte">
      <div className="mx-auto grid max-w-[960px] gap-x-12 gap-y-8 px-6 py-16 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em]">{t.connectivity.headline}</h2>
          <p className="mt-3 leading-relaxed text-grau">{t.connectivity.subline}</p>
        </div>
        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {t.connectivity.features.map((f, i) => (
            <div key={f.title}>
              <dt className="font-heading text-lg font-bold">{f.title}</dt>
              <dd className="mt-1 leading-relaxed text-grau">
                {f.text}
                {i === STARLINK && (
                  <a href="https://starlink.com/de" target="_blank" rel="noopener noreferrer" className="textlink block pt-2 text-tinte">
                    starlink.com
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
