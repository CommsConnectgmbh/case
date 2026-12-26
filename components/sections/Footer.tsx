'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguageStore, useTranslation } from '@/lib/i18n';
import { Linkedin, Star, MessageCircle, Instagram, Facebook } from 'lucide-react';
import { openCookieSettings } from '@/components/ui/CookieConsent';
import { ratgeberLinks } from '@/lib/ratgeber-links';

export default function Footer() {
  const t = useTranslation();
  const language = useLanguageStore((s) => s.language);
  return (
    <footer id="footer" lang={language} className="bg-bg py-12 text-white">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 mb-10">
          <div className="col-span-2 lg:col-span-1">
            <Image src="/images/logo.png" alt="Comms Connect" width={120} height={30} className="h-7 w-auto mb-4" />
            <p className="font-heading font-bold text-lg tracking-tight">Plug. Play. Perform.</p>
          </div>

          <div>
            <h2 className="mb-2 font-heading font-bold">{t.footer.sections.produkte}</h2>
            <ul className="text-[15px] text-muted">
              <li><Link href="/#shop" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">5G Case Standard</Link></li>
              <li><Link href="/technik" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.techSpecs.headline}</Link></li>
              <li><Link href="/zubehoer" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.shop.addonsTitle}</Link></li>
              <li><Link lang="de" href="/ratgeber" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">Ratgeber</Link></li>
              <li><Link lang="de" href="/partner" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">Partner werden</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 font-heading font-bold">{t.footer.sections.rechtliches}</h2>
            <ul className="text-[15px] text-muted">
              <li><a href="/impressum" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.footer.legalLinks.impressum}</a></li>
              <li><a href="/datenschutz" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.footer.legalLinks.datenschutz}</a></li>
              <li><a href="/agb" className="inline-flex min-h-[44px] min-w-[44px] items-center transition-colors duration-200 hover:text-white">{t.footer.legalLinks.agb}</a></li>
              <li><a href="/widerruf" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.footer.legalLinks.widerrufFunktion}</a></li>
              <li><a href="/widerrufsbelehrung" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.footer.legalLinks.widerruf}</a></li>
              <li><a href="/versand" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.footer.legalLinks.versand}</a></li>
              <li><a href="/barrierefreiheit" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{t.footer.legalLinks.barrierefreiheit}</a></li>
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white"
                >
                  {t.footer.legalLinks.cookieEinstellungen}
                </button>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="mb-2 font-heading font-bold">{t.footer.sections.kontakt}</h2>
            <ul className="text-[15px] text-muted">
              <li className="py-2.5 leading-relaxed">Comms Connect GmbH<br />Tal 30, 80331 München</li>
              <li><a href="mailto:info@case-connect.de" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">info@case-connect.de</a></li>
              <li><a href="tel:+498945221556" className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">+49 89 4522 1556</a></li>
            </ul>
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {[
                { href: 'https://www.linkedin.com/company/comms-connect-gmbh', icon: Linkedin, label: 'LinkedIn' },
                { href: 'https://de.trustpilot.com/review/comms-connect.de', icon: Star, label: 'Trustpilot' },
                { href: 'https://wa.me/4915254564856', icon: MessageCircle, label: 'WhatsApp' },
                { href: 'https://www.instagram.com/comms_connect_gmbh/', icon: Instagram, label: 'Instagram' },
                { href: 'https://www.facebook.com/profile.php?id=61579876531335', icon: Facebook, label: 'Facebook' },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-muted transition-colors duration-200 hover:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <nav lang="de" aria-labelledby="footer-ratgeber" className="mb-8">
          <p id="footer-ratgeber" className="mb-2 font-heading font-bold">Ratgeber für mobiles Internet</p>
          <ul className="flex flex-wrap gap-x-6 text-[15px] text-muted">
            {ratgeberLinks.map((a) => (
              <li key={a.slug}>
                <Link href={`/ratgeber/${a.slug}`} className="inline-flex min-h-[44px] items-center transition-colors duration-200 hover:text-white">{a.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pt-6 border-t border-white/10 flex flex-col justify-between gap-2 text-sm text-muted md:flex-row">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.trademark}</span>
        </div>
      </div>
    </footer>
  );
}
