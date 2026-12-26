import { ExternalLink } from 'lucide-react';
import Tabelle from '@/components/ui/Tabelle';
import { DETAILS, HERSTELLER, UEBERSICHT } from '@/lib/technik-daten';

export default function TechSpecs() {
  return (
    <section id="technik" lang="de" aria-label="Technische Daten" className="bg-white text-tinte">
      <div className="mx-auto max-w-[960px] px-6 py-16">
        <Tabelle titel="5G Case Standard" zeilen={UEBERSICHT} />
        <div className="mt-14 space-y-14">
          {DETAILS.map((d) => (
            <Tabelle key={d.category} titel={d.category} zeilen={d.rows} />
          ))}
        </div>

        <h2 className="mt-14 font-heading text-xl font-bold">Herstellerseiten &amp; Plattformen</h2>
        <ul className="mt-2 flex flex-wrap gap-x-8">
          {HERSTELLER.map((link) => (
            <li key={link.name}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className="textlink gap-1.5">
                {link.name}
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-grau">
          Alle technischen Angaben nach Herstellerdokumentation (Stand 2025/2026).
          Änderungen vorbehalten – bitte aktuelle Datenblätter der Hersteller beachten.
        </p>
      </div>
    </section>
  );
}
