'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS } from './faq-data';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" lang="de" className="bg-white text-tinte">
      <div className="mx-auto grid max-w-[1240px] gap-x-16 gap-y-8 px-6 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
        <p className="mb-2 text-grau">
          Häufige Fragen
        </p>
        <h2 className="mb-4 font-heading text-3xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-4xl">
          Was Kunden vor dem Kauf wissen wollen.
        </h2>
        <p className="leading-relaxed text-grau">
          Acht typische Fragen zum 5G-Koffer von Case-Connect: Technik, Stromversorgung, Betrieb
          und Preis. Mehr Details auf Anfrage über{' '}
          <a href="mailto:info@case-connect.de" className="text-tinte underline underline-offset-4">
            info@case-connect.de
          </a>
          .
        </p>
        </div>

        <ul className="lg:col-span-8">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li
                key={f.q}
                className="border-b border-tinte/15 first:border-t"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex min-h-[56px] w-full items-start justify-between gap-4 py-3.5 text-left"
                >
                  <span className="font-heading text-lg font-semibold tracking-tight">
                    {f.q}
                  </span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={`mt-1 flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 leading-relaxed text-grau">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
