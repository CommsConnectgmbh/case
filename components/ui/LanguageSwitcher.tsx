'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguageStore } from '@/lib/i18n/language-store';
import type { Language } from '@/lib/i18n/translations';
import { Globe } from 'lucide-react';

const languages: { code: Language; label: string }[] = [
  { code: 'de', label: 'Deutsch' },
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'it', label: 'Italiano' },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguageStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        type="button"
        className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-2 text-sm font-medium text-white/85 transition-colors duration-200 hover:text-white"
        aria-label={`Select language (${language.toUpperCase()})`}
        aria-expanded={open}
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        <span className="uppercase">{language}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute origin-top-right right-0 top-full mt-2 min-w-[160px] py-1.5
                       rounded-xl overflow-hidden
                       bg-[#1B1B1B]
                       border border-white/[0.08]
                       shadow-2xl shadow-black/40"
          >
            {languages.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                aria-current={code === language}
                onClick={() => {
                  setLanguage(code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between min-h-[44px] px-4 text-sm
                            transition-colors duration-200
                            ${
                              code === language
                                ? 'text-white bg-white/[0.06]'
                                : 'text-white/75 hover:text-white hover:bg-white/[0.06]'
                            }`}
              >
                <span>{label}</span>
                <span className="uppercase text-xs opacity-70">
                  {code}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
