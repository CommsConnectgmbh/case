import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ARTIKEL } from '@/lib/products';
import { sitzungsspeicher } from '@/lib/sitzungsspeicher';

const CART_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes

export interface CartItem {
  productId: string;
  name: string;
  priceNetto: number;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  lastActivity: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

function isExpired(lastActivity: number): boolean {
  return Date.now() - lastActivity > CART_TIMEOUT_MS;
}

/** Abgelegten Warenkorb prüfen: nur bekannte Artikel und ganze Mengen, Name und Preis immer aus lib/products.ts. */
function geprueft(abgelegt: unknown): Pick<CartStore, 'items' | 'lastActivity'> | null {
  const { items, lastActivity } = (abgelegt ?? {}) as { items?: unknown; lastActivity?: unknown };
  if (!Array.isArray(items) || typeof lastActivity !== 'number') return null;
  if (lastActivity > Date.now() || isExpired(lastActivity)) return null;
  const sauber = new Map<string, CartItem>();
  for (const eintrag of items as ({ productId?: unknown; quantity?: unknown } | null)[]) {
    const productId = eintrag?.productId;
    const quantity = eintrag?.quantity;
    if (typeof productId !== 'string' || typeof quantity !== 'number' || !Number.isSafeInteger(quantity) || quantity < 1) continue;
    const artikel = ARTIKEL.get(productId);
    if (artikel && !sauber.has(productId)) sauber.set(productId, { productId, ...artikel, quantity });
  }
  return { items: [...sauber.values()], lastActivity };
}

// skipHydration: geladen wird erst nach dem Mounten (components/ui/SitzungLaden.tsx).
export const useCartStore = create<CartStore>()(persist((set) => ({
  items: [],
  isOpen: false,
  lastActivity: Date.now(),
  addItem: (item) =>
    set((state) => {
      const items = isExpired(state.lastActivity) ? [] : state.items;
      const existing = items.find((i) => i.productId === item.productId);
      if (existing) {
        return {
          items: items.map((i) =>
            i.productId === item.productId ? { ...i, quantity: i.quantity + 1 } : i
          ),
          isOpen: true,
          lastActivity: Date.now(),
        };
      }
      return { items: [...items, { ...item, quantity: 1 }], isOpen: true, lastActivity: Date.now() };
    }),
  removeItem: (productId) =>
    set((state) => ({
      items: isExpired(state.lastActivity) ? [] : state.items.filter((i) => i.productId !== productId),
      lastActivity: Date.now(),
    })),
  updateQuantity: (productId, quantity) =>
    set((state) => {
      if (isExpired(state.lastActivity)) return { items: [], lastActivity: Date.now() };
      return {
        items: quantity <= 0
          ? state.items.filter((i) => i.productId !== productId)
          : state.items.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
        lastActivity: Date.now(),
      };
    }),
  clearCart: () => set({ items: [], lastActivity: Date.now() }),
  openCart: () =>
    set((state) => {
      if (isExpired(state.lastActivity)) return { items: [], isOpen: true, lastActivity: Date.now() };
      return { isOpen: true };
    }),
  closeCart: () => set({ isOpen: false }),
}), {
  name: 'cc_warenkorb',
  storage: sitzungsspeicher,
  skipHydration: true,
  partialize: (s) => ({
    items: s.items.map(({ productId, quantity }) => ({ productId, quantity })),
    lastActivity: s.lastActivity,
  }),
  // Ungültige oder abgelaufene Ablage heißt leerer Korb. Nur ganz ohne Ablage
  // (Speicher gesperrt) gilt weiter der Arbeitsspeicher.
  merge: (abgelegt, aktuell) =>
    abgelegt ? { ...aktuell, ...(geprueft(abgelegt) ?? { items: [], lastActivity: Date.now() }) } : aktuell,
  // Bereinigten Stand zurückschreiben, damit Verworfenes nicht später wieder gilt.
  onRehydrateStorage: () => (state) => {
    if (state) useCartStore.setState({});
  },
}));

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.priceNetto * item.quantity, 0);
}
