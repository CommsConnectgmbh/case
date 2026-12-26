import { createJSONStorage } from 'zustand/middleware';

/**
 * sessionStorage für die Zustand-Stores: übersteht den vollen Seitenwechsel
 * (Klick-Tür /start, Stripe), endet mit dem Tab. Auf dem Server und bei
 * gesperrtem Speicher läuft die Seite ohne Ablage weiter.
 */
export const sitzungsspeicher = createJSONStorage<unknown>(() => ({
  getItem: (key) => {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: (key, wert) => {
    try {
      sessionStorage.setItem(key, wert);
    } catch {
      // gesperrt oder voll: Zustand bleibt im Arbeitsspeicher
    }
  },
  removeItem: (key) => {
    try {
      sessionStorage.removeItem(key);
    } catch {
      // siehe setItem
    }
  },
}));

const KASSE = 'cc_kasse_';

/** Merkt sich die in diesem Tab gestartete Stripe-Kasse. */
export function merkeKasse(kennung: string) {
  try {
    sessionStorage.setItem(KASSE + kennung, '1');
  } catch {
    // gesperrt: dann ist auch kein Warenkorb abgelegt
  }
}

/** Wahr genau einmal je Kasse, die in diesem Tab gestartet wurde. */
export function beendeKasse(kennung: string): boolean {
  try {
    if (!sessionStorage.getItem(KASSE + kennung)) return false;
    sessionStorage.removeItem(KASSE + kennung);
    return true;
  } catch {
    return false;
  }
}
