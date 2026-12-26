'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import TrustBar from '@/components/sections/TrustBar';
import { useStory } from '@/lib/i18n/useStory';

const BILDER = [
  { src: '/images/case-geschlossen.jpg', alt: '5G Case geschlossen: schwarzer PARAT-Systemkoffer mit rotem Tragegriff und Comms-Connect-Logo' },
  { src: '/images/case-offen.jpg', alt: '5G Case geöffnet: Poynting-Panelantenne im Kofferdeckel, Bedienfeld im Kofferunterteil' },
  { src: '/images/anschluesse.jpg', alt: 'Anschlüsse an der Außenseite des 5G Case: LAN, WAN, 12 V Kfz und 230 V Netz' },
  { src: '/images/bedienfeld.jpg', alt: 'Bedienfeld des 5G Case mit Drehwahlschalter, Status-LED und grünem Netzschalter, daneben das leere Staufach' },
  { src: '/images/lieferumfang.jpg', alt: '5G Case geöffnet mit Staufach: Anschlusskabel, 30-m-Netzwerkkabel und Schnellstart-Anleitung' },
  { src: '/images/akku-staufach.jpg', alt: 'Staufach des 5G Case mit eingesetztem 18-V-Werkzeugakku (Akku und Adapter nicht im Lieferumfang)' },
];

export default function Produkt() {
  const s = useStory();
  const [aktiv, setAktiv] = useState(0);

  return (
    <section id="features" className="bg-hell text-tinte">
      <div className="mx-auto max-w-[1240px] px-6 pb-12 pt-20">
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
          <div lang="de" className="lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-white">
              <Image
                key={BILDER[aktiv].src}
                src={BILDER[aktiv].src}
                alt={BILDER[aktiv].alt}
                fill
                sizes="(min-width: 1240px) 570px, (min-width: 1024px) 46vw, 100vw"
                className={aktiv === 0 ? 'object-cover' : 'object-contain'}
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 min-[360px]:grid-cols-6">
              {BILDER.map((bild, i) => (
                <button
                  key={bild.src}
                  type="button"
                  onClick={() => setAktiv(i)}
                  aria-label={bild.alt}
                  aria-pressed={i === aktiv}
                  className={`relative aspect-square min-h-[44px] overflow-hidden rounded-lg border-2 bg-white ${
                    i === aktiv ? 'border-tinte' : 'border-transparent hover:border-tinte/40'
                  }`}
                >
                  <Image src={bild.src} alt="" fill sizes="96px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em] md:text-5xl">{s.produkt.titel}</h2>
            <p className="mt-4 text-lg leading-relaxed text-grau">{s.produkt.text}</p>
            <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {s.produkt.punkte.map((p) => (
                <li key={p.titel}>
                  <h3 className="font-heading text-lg font-bold">{p.titel}</h3>
                  <p className="mt-1 leading-relaxed text-grau">{p.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-8">
              <Link href="/technik" className="textlink">{s.produkt.link_technik}</Link>
              <Link href="/zubehoer" className="textlink">{s.produkt.link_zubehoer}</Link>
            </div>
          </div>
        </div>
        <TrustBar />
      </div>
    </section>
  );
}
