'use client';

import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { useCartStore } from '@/lib/cart-store';
import { formatPrice } from '@/lib/products';

interface AddonCardProps {
  id: string;
  name: string;
  priceNetto: number;
  image: string;
  description: string;
}

export default function AddonCard({ id, name, priceNetto, image, description }: AddonCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const t = useTranslation();

  return (
    <div className="grid grid-cols-[56px_1fr] items-center gap-x-5 gap-y-3 py-5 sm:grid-cols-[56px_1fr_auto_auto]">
      <Image src={image} alt="" width={56} height={56} unoptimized={image.endsWith('.svg')} className="h-14 w-14 rounded-lg bg-white object-cover" />
      <div lang="de" className="min-w-0">
        <h3 className="font-heading font-bold leading-snug">{name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-grau">{description}</p>
      </div>
      <p lang="de" className="col-start-2 whitespace-nowrap tabular-nums sm:col-start-auto sm:text-right">
        <span className="font-semibold">{formatPrice(priceNetto)}</span>{' '}
        <span className="text-sm text-grau sm:block">zzgl. MwSt.</span>
      </p>
      <button
        type="button"
        onClick={() => addItem({ productId: id, name, priceNetto })}
        aria-label={`${t.cart.addToCart}: ${name}`}
        className="knopf col-start-2 justify-self-start border border-tinte/25 bg-white hover:bg-tinte/5 sm:col-start-auto"
      >
        <ShoppingCart size={18} aria-hidden="true" />
        <span className="sm:hidden">{t.cart.addToCart}</span>
      </button>
    </div>
  );
}
