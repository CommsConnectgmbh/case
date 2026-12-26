'use client';

import { useEffect } from 'react';
import { useCartStore } from '@/lib/cart-store';

const VERARBEITET = 'cc_bestellt';

/**
 * Leert den Warenkorb einmal je Kauf. Ohne Stripe-Kennung in der Adresse oder
 * beim erneuten Aufruf derselben Bestätigung bleibt ein neuer Warenkorb stehen.
 */
export default function ClearCartOnMount() {
  useEffect(() => {
    const kennung = new URLSearchParams(window.location.search).get('session_id');
    if (!kennung?.startsWith('cs_')) return;
    try {
      if (sessionStorage.getItem(VERARBEITET) === kennung) return;
      sessionStorage.setItem(VERARBEITET, kennung);
    } catch {
      // Speicher gesperrt: dann gibt es auch keinen abgelegten Warenkorb zu schützen
    }
    useCartStore.getState().clearCart();
  }, []);

  return null;
}
