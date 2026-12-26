'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useCartStore } from '@/lib/cart-store';
import { useLanguageStore } from '@/lib/i18n/language-store';

// Nur diese Seiten sind in alle Sprachen übersetzt. Ratgeber, Partner und
// Rechtstexte bleiben deutsch, dort zeichnen NavBar und Footer sich selbst aus.
const UEBERSETZT = ['/', '/technik', '/zubehoer'];

/** Lädt Warenkorb und Sprache nach dem Mounten und hält <html lang> passend zum Inhalt. */
export default function SitzungLaden() {
  const pfad = usePathname();
  const language = useLanguageStore((s) => s.language);

  useEffect(() => {
    void useLanguageStore.persist.rehydrate();
    void useCartStore.persist.rehydrate();
    // Zurück aus dem Seitencache (etwa von der Kasse): Der Arbeitsspeicher ist
    // veraltet, die Ablage gilt. Sonst käme ein schon bezahlter Warenkorb wieder.
    const zurueck = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      void useLanguageStore.persist.rehydrate();
      void useCartStore.persist.rehydrate();
    };
    window.addEventListener('pageshow', zurueck);
    return () => window.removeEventListener('pageshow', zurueck);
  }, []);

  useEffect(() => {
    document.documentElement.lang = UEBERSETZT.includes(pfad) ? language : 'de';
  }, [pfad, language]);

  return null;
}
