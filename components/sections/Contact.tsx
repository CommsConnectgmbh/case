'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { track } from '@/lib/consent/tags';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', company: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  // Mindestzeit gegen Bots: das Formular schickt mit, wie lange es schon angezeigt wird.
  const angezeigtAb = useRef<number | null>(null);
  useEffect(() => {
    angezeigtAb.current = Date.now();
  }, []);
  const t = useTranslation();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, _t: angezeigtAb.current === null ? 0 : Date.now() - angezeigtAb.current }),
      });
      if (res.ok) {
        setStatus('sent');
        // Conversion nur mit Einwilligung (sonst No-op), ohne Formularinhalte.
        track('generate_lead', { formular: 'kontakt' });
        setForm({ name: '', email: '', phone: '', message: '', company: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="kontakt" className="bg-hell text-tinte">
      <div className="mx-auto grid max-w-[1240px] gap-x-16 gap-y-8 px-6 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
        <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em]">
          {t.contact.headline}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-grau">
          {t.contact.subline}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-8">
          {/* Honeypot — hidden from humans, catches bots. Must stay empty. */}
          <div className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="contact-company">Firma (bitte leer lassen)</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="text-sm font-medium"
              >
                {t.contact.name}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                aria-required="true"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="min-h-[48px] w-full rounded-lg border border-[#8A857D] bg-white px-4 py-3 text-base text-tinte"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-sm font-medium"
              >
                {t.contact.email}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                aria-required="true"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="min-h-[48px] w-full rounded-lg border border-[#8A857D] bg-white px-4 py-3 text-base text-tinte"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-phone"
              className="text-sm font-medium"
            >
              {t.contact.phone}
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="min-h-[48px] w-full rounded-lg border border-[#8A857D] bg-white px-4 py-3 text-base text-tinte"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium"
            >
              {t.contact.message}
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              aria-required="true"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="min-h-[48px] w-full rounded-lg border border-[#8A857D] bg-white px-4 py-3 text-base text-tinte resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="knopf knopf-haupt w-full disabled:opacity-50 sm:w-auto"
          >
            {status === 'sending' ? '...' : (
              <>
                <Send size={16} aria-hidden="true" />
                {t.contact.send}
              </>
            )}
          </button>

          <AnimatePresence mode="wait">
            {status === 'sent' && (
              <motion.p
                key="sent"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -2 }}
                transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                role="status"
                aria-live="polite"
                className="text-base font-medium text-[#17692F]"
              >
                {t.contact.success}
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -2 }}
                transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
                role="alert"
                aria-live="assertive"
                className="text-base font-medium text-[#A81B25]"
              >
                {t.contact.error}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </section>
  );
}
