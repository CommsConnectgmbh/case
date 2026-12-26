import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sitzungsspeicher } from '@/lib/sitzungsspeicher';

const SPRACHEN = ['de', 'en', 'fr', 'es', 'it'] as const;
type Language = (typeof SPRACHEN)[number];

interface LanguageStore {
  language: Language;
  setLanguage: (lang: Language) => void;
}

// skipHydration: Der Server rendert Deutsch. Geladen wird erst nach dem Mounten
// in components/ui/SitzungLaden.tsx, sonst passte das erste Rendern nicht.
export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      language: 'de',
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'cc_sprache',
      storage: sitzungsspeicher,
      skipHydration: true,
      partialize: (s) => ({ language: s.language }),
      merge: (abgelegt, aktuell) => {
        const language = SPRACHEN.find((l) => l === (abgelegt as { language?: unknown } | undefined)?.language);
        return language ? { ...aktuell, language } : aktuell;
      },
    },
  ),
);
