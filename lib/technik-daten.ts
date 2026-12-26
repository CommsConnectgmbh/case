// Technische Angaben zum 5G Case Standard, genutzt auf /technik und /zubehoer.
export const UEBERSICHT = [
  { label: 'Router', value: 'Teltonika RUTX50' },
  { label: 'Mobilfunk', value: '5G (SA und NSA), Rückfall auf 4G LTE' },
  { label: 'Max. Download', value: 'bis 3,3 Gbit/s im 4×4 MIMO (Herstellerangabe, real abhängig von Netz und Standort)' },
  { label: 'SIM', value: 'Dual-SIM mit automatischem Failover' },
  { label: 'WLAN', value: 'Dual-Band-WLAN am Router, zusätzlich Wi-Fi 6 über den mitgelieferten Mesh-Repeater' },
  { label: 'LAN', value: '5 × Gigabit-Ethernet' },
  { label: 'Anschlüsse außen', value: '1 × LAN, 1 × WAN, 1 × 12 V DC (max. 2 A), 1 × 100–240 V AC (50/60 Hz, max. 1 A)' },
  { label: 'Antenne (inkl.)', value: 'Poynting 5G-Panelantenne (A-PANL-0431), im Kofferdeckel verbaut, 4×4 MIMO und GNSS' },
  { label: 'Repeater (inkl.)', value: 'Cudy RE3000 Wi-Fi-6-Mesh-Repeater (AX3000), als Repeater oder Access Point nutzbar' },
  { label: 'Gehäuse', value: 'PARAT-Systemkoffer mit Tragegriff, gefertigt von PARAT in Waldkirchen' },
  { label: 'Remote Mgmt', value: 'Teltonika RMS, 10-Jahres-Lizenz inklusive' },
];

export interface DetailCategory {
  category: string;
  rows: { label: string; value: string }[];
}

export const LIEFERUMFANG: DetailCategory = {
  category: 'Lieferumfang',
  rows: [
    { label: 'Koffer', value: '5G Case mit Teltonika RUTX50 und Poynting 5G-Panelantenne, vorkonfiguriert' },
    { label: 'Repeater', value: 'Cudy RE3000 Wi-Fi-6-Mesh-Repeater (AX3000), Steckernetzteil, 1 × Gigabit-Ethernet' },
    { label: 'Kabel', value: '30 m Cat6-Netzwerkkabel (S/FTP, LSZH, halogenfrei), 230-V-Anschlusskabel, 12-V-Kfz-Anschlusskabel' },
    { label: 'Staufach', value: 'Im Koffer, für Kabel und Akku' },
  ],
};

export const DETAILS: DetailCategory[] = [
  {
    category: 'Anschlüsse außen am Koffer',
    rows: [
      { label: '1 × LAN (RJ45)', value: 'Netzwerkanschluss für das lokale Netz: Endgeräte, Maschinen oder Kameras' },
      { label: '1 × WAN (RJ45)', value: 'Anschluss für eine externe Netz- oder Internetverbindung, durchgeschleift zum WAN-Port des Routers, z. B. Festnetz- oder Satelliten-Uplink' },
      { label: '1 × 12 V DC', value: 'Gleichstromanschluss, max. 2 A, Polarität L+/N−. Versorgung z. B. über die Kfz-Steckdose.' },
      { label: '1 × 100–240 V AC', value: 'Netzanschluss für Wechselspannung, 50/60 Hz, max. 1 A' },
    ],
  },
  {
    category: 'Stromversorgung: drei Quellen',
    rows: [
      { label: 'Netz', value: '100 bis 240 V AC, 50/60 Hz, max. 1 A' },
      { label: 'Akku', value: 'Werkzeugakkus 18 bis 36 V über Brennenstuhl MULTI Battery Adapter (Akku und Adapter nicht im Lieferumfang)' },
      { label: 'Fahrzeug', value: '12 V DC über Kfz-Steckdose (12 bis 13,5 V DC), max. 2 A' },
      { label: 'Hinweis', value: 'Der Akku wird im Koffer nicht geladen. Laden mit dem Originalladegerät.' },
    ],
  },
  {
    category: 'Bedienfeld',
    rows: [
      { label: 'Wahlschalter Betriebsart', value: 'Drehwahlschalter: 0 Aus, 1 Versorgung über 230 V Netz, 2 Versorgung über Akkumulator, 3 Versorgung über 12 V Kfz' },
      { label: 'Statusanzeige Router', value: 'Grüne LED, leuchtet wenn der Router versorgt wird' },
      { label: '230 V Netzschalter', value: 'Grüner Wippschalter für das Netzteil, bei Netzbetrieb zusätzlich einschalten' },
      { label: '230 V Netz, 2 A Sicherung', value: 'Schraubbarer Sicherungshalter am Bedienfeld, Stecksicherungen für Akku und Kfz im Technikfach' },
    ],
  },
  LIEFERUMFANG,

  {
    category: 'Antenne: Poynting A-PANL-0431 im Kofferdeckel',
    rows: [
      { label: 'Frequenzbereich', value: '410 bis 6000 MHz, deckt 4G LTE und 5G inklusive n78 ab (Herstellerangabe)' },
      { label: 'Gewinn', value: '7,8 dBi Spitzengewinn, Panelbauform mit rundstrahlender Charakteristik' },
      { label: 'MIMO', value: '4×4 MIMO Mobilfunk. Alle vier Mobilfunkpfade des RUTX50 liegen auf der Panelantenne, nicht auf Stabantennen am Gehäuse.' },
      { label: 'GNSS', value: 'Integrierte Dual-Band-GNSS-Antenne, am GNSS-Eingang des Routers angeschlossen (GPS, GLONASS, Galileo, BeiDou, QZSS)' },
      { label: 'Montage', value: 'Flach im Kofferdeckel verbaut, richtet sich beim Öffnen des Deckels mit aus' },
    ],
  },
  {
    category: 'WLAN erweitern: Cudy RE3000 (im Lieferumfang)',
    rows: [
      { label: 'Standard', value: 'Wi-Fi 6 (802.11ax), Dual-Band AX3000: bis 2.402 Mbit/s auf 5 GHz und 574 Mbit/s auf 2,4 GHz (Herstellerangaben)' },
      { label: 'Betriebsart 1', value: 'Repeater: verlängert das WLAN des Koffers drahtlos, z. B. um eine Etage oder Hallenhälfte' },
      { label: 'Betriebsart 2', value: 'Access Point: per Netzwerkkabel an den Koffer angebunden und spannt am Zielort ein eigenes WLAN auf' },
      { label: 'Anschluss', value: '1 × Gigabit-Ethernet, passend zum 30 m Cat6-Kabel im Lieferumfang' },
      { label: 'Stromversorgung', value: 'Steckernetzteil 100 bis 240 V. Der Repeater braucht am Einsatzort eine eigene Steckdose und läuft nicht über den Werkzeugakku des Koffers.' },
    ],
  },
  {
    category: 'Betriebshinweise',
    rows: [
      { label: 'Aufstellung', value: 'Betrieb mit geöffnetem Deckel und geöffnetem Staufach (Wärmeabfuhr)' },
      { label: 'Umgebungstemperatur', value: '0 bis 35 °C' },
      { label: 'Umgebung', value: 'Nicht bei Regen oder in feuchter Umgebung betreiben' },
      { label: 'Transport', value: 'Akku bei Transport entnehmen' },
      { label: 'Zielgruppe', value: 'Für gewerbliche Anwender und geschultes Personal (B2B)' },
    ],
  },
];

export const HERSTELLER = [
  { name: 'Teltonika RUTX50', url: 'https://teltonika-networks.com/products/routers/rutx50' },
  { name: 'Teltonika RMS', url: 'https://www.teltonika-networks.com/de/newsroom/rms-connect-your-expert-remote-management-tool' },
  { name: 'Poynting A-PANL-0431', url: 'https://poynting.tech/antennas/panl-431/' },
  { name: 'Cudy RE3000', url: 'https://www.cudy.com/products/re3000-1-0' },
];
