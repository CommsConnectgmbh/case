'use client';

import Image from 'next/image';
import { Check } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import { useCartStore } from '@/lib/cart-store';
import { formatPrice } from '@/lib/products';

interface ProductCardProps {
  id: string;
  name: string;
  subtitle: string;
  priceNetto: number;
  image: string;
  features: readonly string[];
}

export default function ProductCard({ id, name, subtitle, priceNetto, image, features }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const t = useTranslation();

  return (
    <div className="grid gap-x-10 gap-y-8 rounded-2xl bg-white p-6 sm:p-8 md:grid-cols-[5fr_6fr]">
      <div lang="de" className="flex flex-col">
        <Image src={image} alt={name} width={1536} height={1024} sizes="(min-width: 1024px) 330px, (min-width: 768px) 40vw, 90vw" className="h-auto w-full rounded-lg" />
        <h3 className="mt-6 font-heading text-2xl font-bold">{name}</h3>
        <p className="text-grau">{subtitle}</p>
        <p className="mt-4 text-sm text-grau">UVP</p>
        <p>
          <span className="font-heading text-4xl font-bold tracking-tight">{formatPrice(priceNetto)}</span>{' '}
          <span className="whitespace-nowrap text-sm text-grau">zzgl. MwSt.</span>
        </p>
      </div>
      <div className="flex flex-col">
        <ul lang="de" className="flex-1 space-y-2.5">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-[15px] leading-snug">
              <Check size={16} aria-hidden="true" className="mt-0.5 flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => addItem({ productId: id, name, priceNetto })} className="knopf knopf-haupt mt-8 w-full">
          {t.cart.addToCart}
        </button>
      </div>
    </div>
  );
}
