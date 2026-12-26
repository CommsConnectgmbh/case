'use client';

import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/lib/cart-store';
import { useTranslation, useLanguageStore } from '@/lib/i18n';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import TuerLink from '@/components/ui/TuerLink';

const PARTNER_LABEL: Record<string, string> = {
  de: 'Partner werden',
  en: 'Become a Partner',
  fr: 'Devenir partenaire',
  es: 'Hazte socio',
  it: 'Diventa partner',
};

const KAUFEN =
  'hidden min-h-[44px] items-center rounded-full bg-white px-5 text-sm font-semibold text-bg transition-colors duration-200 hover:bg-white/85 sm:inline-flex';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, openCart } = useCartStore();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const t = useTranslation();
  const language = useLanguageStore((s) => s.language);
  const partnerLabel = PARTNER_LABEL[language] ?? PARTNER_LABEL.de;
  // Auf der Startseite scrollt "Kaufen" nur zum Shop; von allen anderen
  // Seiten aus geht der Klick ueber die Klick-Tuer und wird gezaehlt.
  const aufStartseite = usePathname() === '/';

  // Durchsichtig nur ganz oben, dort beginnt jede Seite dunkel. Danach dunkler
  // Grund, damit die Leiste auch ueber hellen Abschnitten lesbar bleibt.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const links = [
    { href: '/#shop', label: t.nav.links.produkte },
    { href: '/#features', label: t.nav.links.features },
    { href: '/#usecases', label: t.nav.links.anwendungen },
    { href: '/ratgeber', label: 'Ratgeber' },
    { href: '/#kontakt', label: t.nav.links.kontakt },
    { href: '/partner', label: partnerLabel },
  ];

  return (
    <nav
      lang={language}
      className={`fixed left-0 right-0 top-0 z-50 text-white transition-colors duration-200 ${
        scrolled || mobileOpen ? 'bg-bg' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-6">
        <Link href="/" className="flex min-h-[44px] flex-shrink-0 items-center">
          <Image src="/images/logo.png" alt="Comms Connect" width={120} height={30} className="h-6 w-auto" />
        </Link>

        <div className="hidden items-center gap-6 text-sm text-white/85 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-[44px] items-center whitespace-nowrap transition-colors duration-200 hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={openCart}
            data-warenkorb-knopf
            className="relative flex h-11 w-11 items-center justify-center text-white/85 transition-colors duration-200 hover:text-white"
            aria-label={itemCount > 0 ? `${t.cart.cartTitle} (${itemCount})` : t.cart.cartTitle}
          >
            <ShoppingCart size={20} aria-hidden="true" />
            {itemCount > 0 && (
              <span aria-hidden="true" className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cta px-1 text-[11px] font-bold tabular-nums text-bg">
                {itemCount}
              </span>
            )}
          </button>
          {aufStartseite ? (
            <Link href="/#shop" className={KAUFEN}>
              {t.nav.buyButton}
            </Link>
          ) : (
            <TuerLink ziel="shop" className={KAUFEN}>
              {t.nav.buyButton}
            </TuerLink>
          )}
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="-mr-3 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            aria-controls="hauptmenue"
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="hauptmenue" hidden={!mobileOpen} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 lg:hidden">
        <ul className="px-6 py-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setMobileOpen(false)} className="flex min-h-[48px] items-center text-base text-white/85 hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
