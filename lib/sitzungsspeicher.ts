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
