'use client';

import { ShoppingCart } from 'lucide-react';
import { useCartStore, getCartTotal } from '@/lib/cart-store';
import { formatPrice } from '@/lib/products';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/lib/i18n';

export default function FloatingCart() {
  const t = useTranslation();
  const { items, openCart } = useCartStore();
  const total = getCartTotal(items);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.button
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          onClick={openCart}
          aria-label={`${t.cart.cartTitle}: ${itemCount}, ${formatPrice(total)}`}
          className="fixed bottom-6 right-6 z-40 flex min-h-[48px] items-center gap-3 rounded-full bg-cta px-5 text-bg shadow-xl transition-colors hover:bg-[#FF8459]"
        >
          <ShoppingCart size={20} aria-hidden="true" />
          <span className="font-bold">{itemCount}</span>
          <span className="text-sm">{formatPrice(total)}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
