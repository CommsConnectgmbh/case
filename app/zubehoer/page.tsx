import type { Metadata } from 'next';
import Footer from '@/components/sections/Footer';
import NavBar from '@/components/sections/NavBar';
import Zubehoer from '@/components/sections/Zubehoer';
import SeitenFuss from '@/components/story/SeitenFuss';
import SeitenKopf from '@/components/story/SeitenKopf';
import CartDrawer from '@/components/ui/CartDrawer';
import FloatingCart from '@/components/ui/FloatingCart';
import { STORY } from '@/lib/i18n/story';
import { seitenMeta } from '@/lib/seo';

const { meta_titel, meta_beschreibung } = STORY.de.zubehoer_seite;

export const metadata: Metadata = {
  title: { absolute: meta_titel },
  description: meta_beschreibung,
  ...seitenMeta('/zubehoer', meta_titel, meta_beschreibung),
};

export default function ZubehoerSeite() {
  return (
    <>
      <NavBar />
      <main>
        <SeitenKopf seite="zubehoer_seite" />
        <Zubehoer />
        <SeitenFuss weiter="technik" />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingCart />
    </>
  );
}
