export const PRODUCTS = {
  standard: {
    id: 'case-standard',
    name: '5G Case Standard',
    subtitle: 'Mit Teltonika RUTX50',
    priceNetto: 1999,
    image: '/images/case-geschlossen.jpg',
    description: 'Mobiles 5G-Koffersystem mit Teltonika RUTX50 Router (Dual-SIM, Dual-Band-WLAN, 5 × Gigabit-Ethernet), Teltonika RMS mit 10-Jahres-Lizenz, Poynting 5G-Panelantenne (A-PANL-0431) mit 4×4 MIMO und GNSS im Kofferdeckel, Cudy RE3000 Wi-Fi-6-Mesh-Repeater, 30 m Cat6-Netzwerkkabel, robuster PARAT-Systemkoffer, gefertigt von PARAT in Waldkirchen. Akkubetrieb möglich, Akku und Markenadapter nicht im Lieferumfang enthalten.',
    features: [
      'Teltonika RUTX50 5G-Router (Dual-SIM)',
      'Teltonika RMS 10-Year Management Service',
      'Dual-Band-WLAN & 5 × Gigabit-Ethernet',
      'Poynting 5G-Panelantenne im Kofferdeckel: 4×4 MIMO und GNSS',
      'Cudy RE3000 Wi-Fi-6-Mesh-Repeater (AX3000) inklusive',
      '30 m Cat6-Netzwerkkabel (S/FTP, LSZH)',
      'Stromquellen: Netz, Akku oder 12 V Kfz',
      'Robuster PARAT-Systemkoffer, vorkonfiguriert',
      'Akkubetrieb möglich (Akku separat)',
    ],
  },
} as const;

export const ADDONS = {
  einhellKit: {
    id: 'addon-einhell-kit',
    name: 'Einhell Power X-Change Starter-Kit 18V 4Ah',
    priceNetto: 42.01,
    image: '/images/akku-kit-neutral.svg',
    description: '18V Akku (4Ah) + Ladegerät für den autarken Betrieb des 5G Case. Passender Brennenstuhl Markenadapter (Einhell-kompatibel) separat erforderlich.',
  },
  adapters: [
    { id: 'adapter-bosch', name: 'Brennenstuhl Adapter – Bosch Professional', marken: ['Bosch Professional'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Bosch Professional 18V Akkus. Akku nicht enthalten.' },
    { id: 'adapter-dewalt', name: 'Brennenstuhl Adapter – Milwaukee / DeWalt', marken: ['Milwaukee', 'DeWalt'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Ein Adapter für beide Systeme: Milwaukee und DeWalt 18V Akkus (Brennenstuhl 1172640066). Akku nicht enthalten.' },
    { id: 'adapter-makita', name: 'Brennenstuhl Adapter – Makita', marken: ['Makita'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Makita 18V Akkus. Akku nicht enthalten.' },
    { id: 'adapter-festool', name: 'Brennenstuhl Adapter – Festool', marken: ['Festool'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Festool 18V Akkus. Akku nicht enthalten.' },
    { id: 'adapter-flex', name: 'Brennenstuhl Adapter – Flex', marken: ['Flex'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Flex 18V Akkus. Akku nicht enthalten.' },
    { id: 'adapter-metabo', name: 'Brennenstuhl Adapter – Metabo CAS', marken: ['Metabo CAS'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Metabo CAS 18V Akkus. Akku nicht enthalten.' },
    { id: 'adapter-einhell', name: 'Brennenstuhl Adapter – Einhell', marken: ['Einhell'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Einhell 18V Akkus. Akku nicht enthalten.' },
    { id: 'adapter-hikoki', name: 'Brennenstuhl Adapter – Hikoki', marken: ['Hikoki'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Hikoki 18V Akkus. Akku nicht enthalten.' },
    { id: 'adapter-fein', name: 'Brennenstuhl Adapter – Fein', marken: ['Fein'], priceNetto: 16.80, image: '/images/adapter-neutral.svg', description: 'Adapter für Fein 18V Akkus. Akku nicht enthalten.' },
  ],
} as const;

/** Akkumarken, für die es einen Adapter gibt. Milwaukee und DeWalt teilen sich einen. */
export const AKKUMARKEN: readonly string[] = ADDONS.adapters.flatMap((a) => [...a.marken]);

/** Alles, was im Warenkorb liegen kann, nach Kennung. */
export const ARTIKEL: ReadonlyMap<string, { name: string; priceNetto: number }> = new Map(
  [PRODUCTS.standard, ADDONS.einhellKit, ...ADDONS.adapters].map((a) => [a.id, { name: a.name, priceNetto: a.priceNetto }]),
);

export function formatPrice(price: number): string {
  return price.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
}
