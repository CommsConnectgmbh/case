'use client';

import { useTranslation } from '@/lib/i18n';

export default function RemoteManagement() {
  const t = useTranslation();

  return (
    <section className="bg-white text-tinte">
      <div className="mx-auto max-w-[960px] px-6 py-16">
        <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em]">{t.remoteManagement.headline}</h2>
        <p className="mt-3 max-w-[40rem] leading-relaxed text-grau">{t.remoteManagement.subline}</p>
        <dl className="mt-8">
          {t.remoteManagement.features.map((f) => (
            <div key={f.title} className="grid gap-x-12 gap-y-1 border-t border-tinte/10 py-4 sm:grid-cols-[2fr_3fr]">
              <dt className="font-heading text-lg font-bold">{f.title}</dt>
              <dd className="leading-relaxed text-grau">{f.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
