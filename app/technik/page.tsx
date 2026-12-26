import type { Metadata } from 'next';
import Footer from '@/components/sections/Footer';
import NavBar from '@/components/sections/NavBar';
import BatteryCompat from '@/components/sections/BatteryCompat';
import Connectivity from '@/components/sections/Connectivity';
import RemoteManagement from '@/components/sections/RemoteManagement';
import TechSpecs from '@/components/sections/TechSpecs';
import SeitenFuss from '@/components/story/SeitenFuss';
import SeitenKopf from '@/components/story/SeitenKopf';
import CartDrawer from '@/components/ui/CartDrawer';
import FloatingCart from '@/components/ui/FloatingCart';
import { STORY } from '@/lib/i18n/story';
import { seitenMeta } from '@/lib/seo';

const { meta_titel, meta_beschreibung } = STORY.de.technik_seite;

export const metadata: Metadata = {
  title: { absolute: meta_titel },
  description: meta_beschreibung,
  ...seitenMeta('/technik', meta_titel, meta_beschreibung),
};

export default function TechnikSeite() {
  return (
    <>
      <NavBar />
      <main>
        <SeitenKopf seite="technik_seite" />
        <TechSpecs />
        <Connectivity />
        <RemoteManagement />
        <BatteryCompat />
        <SeitenFuss weiter="zubehoer" />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingCart />
    </>
  );
}
