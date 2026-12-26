'use client';

import { useEffect } from 'react';
import { useCartStore } from '@/lib/cart-store';
import { beendeKasse } from '@/lib/sitzungsspeicher';

/**
 * Leert den Warenkorb einmal je Kauf. Nur wenn die Bestätigung zu einer Kasse
 * aus diesem Tab gehört: Alte oder fremde Links lassen den Warenkorb stehen.
 */
export default function ClearCartOnMount() {
  useEffect(() => {
    const kennung = new URLSearchParams(window.location.search).get('session_id');
    if (kennung && beendeKasse(kennung)) useCartStore.getState().clearCart();
  }, []);

  return null;
}
