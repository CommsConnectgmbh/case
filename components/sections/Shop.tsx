'use client';

import Link from 'next/link';
import ProductCard from '@/components/ui/ProductCard';
import { useStory } from '@/lib/i18n/useStory';
import { PRODUCTS } from '@/lib/products';

export default function Shop() {
  const s = useStory();

  return (
    <section id="shop" className="bg-[#E9E6E1] text-tinte">
      <div className="mx-auto grid max-w-[1240px] gap-x-16 gap-y-8 px-6 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <h2 className="font-heading text-4xl font-bold leading-[1.08] tracking-[-0.02em]">{s.kauf.titel}</h2>
          <p className="mt-4 text-lg leading-relaxed text-grau">{s.kauf.text}</p>
          <div className="mt-4 flex flex-wrap gap-x-8 lg:flex-col lg:items-start">
            <a href="#kontakt" className="textlink">{s.kauf.link_beratung}</a>
            <Link href="/zubehoer" className="textlink">{s.produkt.link_zubehoer}</Link>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ProductCard {...PRODUCTS.standard} />
        </div>
      </div>
    </section>
  );
}
