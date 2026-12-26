'use client';

import { useCartStore, getCartTotal } from '@/lib/cart-store';
import { formatPrice } from '@/lib/products';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from '@/lib/i18n';
import { useLanguageStore } from '@/lib/i18n/language-store';
import { merkeKasse } from '@/lib/sitzungsspeicher';
import { track } from '@/lib/consent/tags';

const BEDIENBAR = 'a[href], button:not([disabled]), input:not([disabled])';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();
  const total = getCartTotal(items);
  const [loading, setLoading] = useState(false);
  const t = useTranslation();
  const language = useLanguageStore((s) => s.language);
  const dialog = useRef<HTMLDivElement>(null);

  // Fokus beim Öffnen in den Dialog, beim Schließen zurück zum Auslöser. Gibt es
  // den nicht mehr (oder setzt der Browser beim Klick keinen Fokus), zum Warenkorb-Knopf.
  useEffect(() => {
    if (!isOpen) return;
    const ausloeser = document.activeElement;
    dialog.current?.focus();
    return () => {
      const ziel =
        ausloeser instanceof HTMLElement && ausloeser !== document.body && ausloeser.isConnected
          ? ausloeser
          : document.querySelector<HTMLElement>('[data-warenkorb-knopf]');
      ziel?.focus();
    };
  }, [isOpen]);

  // Verschwindet der fokussierte Knopf mit seinem Artikel, bleibt der Fokus im Dialog.
  useEffect(() => {
    if (isOpen && !dialog.current?.contains(document.activeElement)) dialog.current?.focus();
  }, [isOpen, items]);

  useEffect(() => {
    if (!isOpen) return;
    const taste = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeCart();
        return;
      }
      const feld = dialog.current;
      if (e.key !== 'Tab' || !feld) return;
      const ziele = feld.querySelectorAll<HTMLElement>(BEDIENBAR);
      const erstes = ziele[0];
      const letztes = ziele[ziele.length - 1];
      const aktiv = document.activeElement;
      const drinnen = feld.contains(aktiv);
      if (e.shiftKey && (!drinnen || aktiv === erstes || aktiv === feld)) {
        e.preventDefault();
        letztes.focus();
      } else if (!e.shiftKey && (!drinnen || aktiv === letztes)) {
        e.preventDefault();
        erstes.focus();
      }
    };
    document.addEventListener('keydown', taste);
    return () => document.removeEventListener('keydown', taste);
  }, [isOpen, closeCart]);

  async function handleCheckout() {
    setLoading(true);
    // Conversion nur mit Einwilligung (sonst No-op), ohne Warenkorbinhalt.
    track('begin_checkout');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Fehler beim Checkout. Bitte versuchen Sie es erneut.');
        return;
      }
      if (data.id) merkeKasse(data.id);
      if (data.url) window.location.href = data.url;
    } catch {
      alert('Fehler beim Checkout. Bitte versuchen Sie es erneut.');
    } finally {
      setLoading(false);
    }
  }

  // z-[110]: über dem Cookie-Hinweis (z-[100]), der sonst die Kasse verdeckt.
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 z-[110]"
          />

          <motion.div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            lang={language}
            aria-labelledby="warenkorb-titel"
            tabIndex={-1}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-surface z-[110] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 id="warenkorb-titel" className="font-heading text-xl font-bold">{t.cart.cartTitle}</h2>
              <button onClick={closeCart} aria-label={t.cart.close} className="-m-3 flex h-11 w-11 items-center justify-center transition-colors hover:text-muted">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain no-scrollbar p-6 space-y-4">
              {items.length === 0 ? (
                <p className="text-muted text-center py-8">{t.cart.empty}</p>
              ) : (
                items.map((item) => (
                  <div key={item.productId} className="glass rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-sm pr-4">{item.name}</h3>
                      <button onClick={() => removeItem(item.productId)} disabled={loading} aria-label={`${t.cart.remove}: ${item.name}`} className="-mr-3 -mt-3 flex h-11 w-11 flex-shrink-0 items-center justify-center text-muted hover:text-red-400">
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          disabled={loading}
                          aria-label={`${t.cart.less}: ${item.name}`}
                          className="h-11 w-11 rounded-md bg-white/5 flex items-center justify-center hover:bg-white/10"
                        >
                          <Minus size={16} aria-hidden="true" />
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          disabled={loading}
                          aria-label={`${t.cart.more}: ${item.name}`}
                          className="h-11 w-11 rounded-md bg-white/5 flex items-center justify-center hover:bg-white/10"
                        >
                          <Plus size={16} aria-hidden="true" />
                        </button>
                      </div>
                      <span className="font-bold text-sm">{formatPrice(item.priceNetto * item.quantity)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-white/10">
                <div className="flex justify-between mb-4">
                  <span lang="de" className="text-muted">Gesamt (zzgl. MwSt.)</span>
                  <span className="font-heading text-xl font-bold">{formatPrice(total)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full knopf knopf-haupt disabled:opacity-50"
                >
                  {loading ? '…' : t.cart.checkout}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
