// Ratgeber-Content für case-connect.de — SEO-Hub rund um den 5G-Koffer.
// Jeder Artikel zielt auf ein Such-Keyword und verlinkt zurück auf den Shop.

export type FAQ = { q: string; a: string };
// Absätze (p) dürfen Links als [Text](/pfad) oder [Text](https://…) enthalten, siehe lib/absatz-links.ts.
export type Section = { h2: string; p: string[]; bullets?: string[] };
export type Article = {
  slug: string;
  keyword: string;
  title: string; // H1
  metaTitle: string;
  metaDescription: string;
  datePublished: string;
  dateModified: string; // letzte inhaltliche Aenderung (Sitemap lastmod, Article-Schema)
  readingMinutes: number;
  teaser: string;
  lead: string;
  related: string[]; // Slugs für „Weiterlesen“, thematisch passend
  sections: Section[];
  faq: FAQ[];
};

export const articles: Article[] = [
  {
    slug: 'mobiles-internet-baustelle',
    keyword: 'Internet Baustelle',
    title: 'Internet auf der Baustelle: So kommt WLAN ohne Festnetz in den Container',
    metaTitle: 'Internet und WLAN auf der Baustelle',
    metaDescription:
      'Internet auf der Baustelle ohne Festnetz: Hotspot, 5G-Router, Satellit und Festanschluss im Vergleich. Dazu: WLAN im Baucontainer verteilen und Strom planen.',
    datePublished: '2026-06-04',
    dateModified: '2026-12-25',
    readingMinutes: 6,
    teaser: 'Hotspot, 5G-Koffer, Satellit oder Festanschluss: welche Lösung zu welcher Baustelle passt und wie du das WLAN vor Ort verteilst.',
    lead: 'Für die meisten Baustellen ohne Festnetz ist ein Router mit SIM-Karte der einfachste Weg ins Internet. Voraussetzung ist Mobilfunkempfang. Fehlt er, bleibt Satellit. Ein Festanschluss lohnt sich bei langen Projekten, wenn er rechtzeitig verfügbar ist.',
    related: ['outdoor-5g-koffer', 'wie-funktioniert-ein-5g-internetkoffer', '5g-koffer-mieten-oder-kaufen'],
    sections: [
      {
        h2: 'Welche Lösung passt zu deiner Baustelle?',
        p: ['Entscheidend sind Empfang, Bauzeit und die Zahl der Geräte. Diese Übersicht hilft bei der ersten Auswahl:'],
        bullets: [
          'Eine Person, kurzer Einsatz: Handy-Hotspot',
          'Baucontainer mit mehreren Geräten: 5G-Router oder 5G-Koffer',
          'Kein Mobilfunkempfang: Satellit',
          'Lange Bauzeit an einem Ort: Festanschluss, bis zur Schaltung mobil überbrücken',
          'Großes Werksgelände mit eigener IT: privates 5G-Campusnetz',
        ],
      },
      {
        h2: 'Handy-Hotspot und LTE-Stick',
        p: [
          'Für einen Laptop und ein paar E-Mails reicht der Hotspot. Sobald Bauleitung, Tablets und Kameras gleichzeitig online sein sollen, wird er unpraktisch: Das Netz verschwindet mit dem Handy, wenn dessen Besitzer die Baustelle verlässt.',
        ],
      },
      {
        h2: '5G-Router oder 5G-Koffer',
        p: [
          'Ein Mobilfunkrouter bleibt vor Ort und versorgt alle Geräte über ein gemeinsames WLAN. Im 5G-Koffer sind Router, Antenne und Stromversorgung bereits verbaut. [So funktioniert ein 5G-Internetkoffer](/ratgeber/wie-funktioniert-ein-5g-internetkoffer).',
          'Der 5G Case von Case Connect nimmt zwei SIM-Karten auf und wechselt auf die zweite, wenn das erste Netz ausfällt. Er läuft am Stromnetz, am Werkzeugakku oder an der 12-V-Steckdose im Fahrzeug. Akku und Markenadapter gehören nicht zum Lieferumfang.',
          'Aufgestellt wird er trocken, zum Beispiel im Baucontainer oder im Rohbau unter Dach. Für Regen und feuchte Umgebung ist er nicht geeignet. Worauf du beim Kauf achten solltest, steht unter [Kaufkriterien für Outdoor-5G-Koffer](/ratgeber/outdoor-5g-koffer).',
        ],
      },
      {
        h2: 'Satelliten-Internet im Funkloch',
        p: [
          'Satellit hilft dort, wo kein Mobilfunknetz ankommt. Die Antenne braucht freie Sicht zum Himmel und einen festen Platz, an dem weder Kran noch Gerüst im Weg stehen. Prüfe vorher auch die laufenden Kosten des Tarifs.',
        ],
      },
      {
        h2: 'Festanschluss und Campusnetz',
        p: [
          'Ein Festanschluss passt zu langen Projekten mit fester Bauleitung. Frag den Liefertermin früh beim Anbieter an und plane eine mobile Verbindung für die Zeit bis zur Schaltung ein.',
          'Ein privates 5G-Campusnetz ist etwas für große Areale. Es braucht eigene Frequenzen, Planung und Technik und ist für eine gewöhnliche Baustelle meist zu aufwendig.',
        ],
      },
      {
        h2: 'WLAN auf der Baustelle verteilen',
        p: [
          'Stell den Router dorthin, wo der Mobilfunkempfang gut ist. Das ist oft ein Platz am Fenster und nicht die Mitte des Containers. Stahlwände und Betondecken schwächen das WLAN, deshalb braucht der zweite Container meist einen eigenen Zugangspunkt.',
          'Beim 5G Case liegen dafür ein 30 m langes Netzwerkkabel und ein WLAN-Repeater bei. Der Repeater kann das Signal per Funk verlängern oder am Ende des Kabels ein eigenes WLAN aufbauen. Er braucht dort eine Steckdose. Kameras und Drucker lassen sich auch direkt per Kabel an die fünf Netzwerkanschlüsse des Routers hängen.',
        ],
        bullets: [
          'Empfang am geplanten Standort vorher mit dem Handy testen, möglichst in zwei Netzen',
          'Gäste und Nachunternehmer nicht ins Netz der Bauleitung lassen',
          'Datenvolumen für Kameras und Planstände einrechnen',
          'Bei Akkubetrieb Ersatzakkus bereitlegen',
        ],
      },
    ],
    faq: [
      { q: 'Wie bekomme ich Internet auf eine Baustelle ohne Festnetz?', a: 'Mit einem Router und einer Daten-SIM, sofern Mobilfunkempfang vorhanden ist. Der Router baut im Container ein WLAN auf. Ohne Empfang kommt Satelliten-Internet infrage.' },
      { q: 'Wie schnell ist ein 5G-Koffer einsatzbereit?', a: 'Der 5G Case kommt vorkonfiguriert. Du setzt die SIM-Karte ein, schließt Strom an, wählst die Stromquelle und verbindest deine Geräte.' },
      { q: 'Funktioniert Baustellen-WLAN ohne Stromanschluss?', a: 'Ja. Der 5G Case läuft auch am Werkzeugakku oder an der 12-V-Steckdose im Fahrzeug. Wie lange ein Akku reicht, hängt von seiner Größe und der Last ab.' },
      { q: 'Wie weit reicht das WLAN auf der Baustelle?', a: 'Das hängt von Wänden, Containern und Endgeräten ab. Eine pauschale Meterzahl wäre unseriös. Größere Entfernungen überbrückst du per Netzwerkkabel und mit einem weiteren Zugangspunkt.' },
    ],
  },
  {
    slug: '5g-koffer-mieten-oder-kaufen',
    keyword: '5G Koffer mieten',
    title: '5G-Koffer mieten oder kaufen? Wann sich was rechnet',
    metaTitle: '5G-Koffer mieten oder kaufen — wann sich was lohnt',
    metaDescription:
      'Lohnt sich ein 5G-Koffer zur Miete oder zum Kauf? Wir vergleichen beide Wege nach Einsatzdauer, Häufigkeit und Kosten — mit klarer Entscheidungshilfe.',
    datePublished: '2026-06-04',
    dateModified: '2026-09-11',
    readingMinutes: 5,
    teaser: 'Kurzer Einsatz oder Dauerbedarf? Die Faustregel, ab wann sich Kauf gegenüber Miete lohnt.',
    lead: 'Ob sich Mieten oder Kaufen eines 5G-Koffers lohnt, hängt an drei Fragen: Wie oft brauchst du ihn, wie lange jeweils, und willst du ihn an Kunden weitergeben? Hier ist die Entscheidungshilfe.',
    related: ['wie-funktioniert-ein-5g-internetkoffer', 'mobiles-internet-baustelle', 'wlan-fuer-events'],
    sections: [
      {
        h2: 'Wann Mieten sinnvoll ist',
        p: [
          'Miete passt, wenn der Bedarf punktuell ist: ein einzelnes Event, eine kurze Bauphase, ein einmaliger Dreh. Du zahlst nur für den Zeitraum und musst dich nicht um Lagerung, Updates oder SIM-Verträge kümmern.',
        ],
        bullets: ['Einmalige oder seltene Einsätze', 'Projekte mit klarem Anfang und Ende', 'Test, bevor man sich für den Kauf entscheidet'],
      },
      {
        h2: 'Wann Kaufen sich rechnet',
        p: [
          'Sobald der Koffer mehrmals im Jahr im Einsatz ist, kippt die Rechnung schnell zugunsten des Kaufs — Mietkosten summieren sich, ein gekauftes Gerät steht jederzeit bereit. Für Betriebe mit wiederkehrendem Bedarf (Servicetechnik, Eventtechnik, mehrere Baustellen) ist Kauf meist die günstigere und flexiblere Wahl.',
        ],
        bullets: ['Mehrfacher Einsatz pro Jahr', 'Sofortige Verfügbarkeit ohne Buchung', 'Volle Kontrolle über SIM, Konfiguration und Einsatzort'],
      },
      {
        h2: 'Der dritte Weg: weitervermieten',
        p: [
          'Für IT-Systemhäuser, Eventausstatter und Geräte-Vermieter ist der Koffer selbst ein Produkt: einmal kaufen, mehrfach an Endkunden vermieten. Dann amortisiert sich der Kauf über die Mieteinnahmen — und du baust ein wiederkehrendes Geschäft auf.',
        ],
      },
      {
        h2: 'Case Connect: kaufen ab Lager',
        p: [
          'Case Connect ist als Kaufgerät ausgelegt: der 5G Case Standard, sofort lieferbar, ohne Mindestlaufzeit. Wer wiederverkaufen oder selbst vermieten möchte, findet im Partnerprogramm passende Konditionen.',
        ],
      },
    ],
    faq: [
      { q: 'Ab wann lohnt sich der Kauf gegenüber der Miete?', a: 'Als Faustregel: sobald der Koffer mehr als zwei- bis dreimal im Jahr gebraucht wird, ist Kauf in der Regel günstiger als wiederholte Miete.' },
      { q: 'Kann ich einen gekauften Koffer selbst weitervermieten?', a: 'Ja — das ist ein gängiges Modell für Systemhäuser und Vermieter. Über das Partnerprogramm gibt es dafür eigene Konditionen.' },
      { q: 'Gibt es eine Mindestlaufzeit beim Kauf?', a: 'Nein. Der Koffer wird gekauft und gehört dir — ohne Vertragsbindung oder laufende Gebühren für das Gerät.' },
    ],
  },
  {
    slug: 'wlan-fuer-events',
    keyword: 'Event-WLAN',
    title: 'Event-WLAN ohne Festanschluss: Netz für Veranstaltungen richtig planen',
    metaTitle: 'Event-WLAN ohne Festanschluss planen',
    metaDescription:
      'WLAN für Veranstaltungen ohne Festanschluss: Was ein 5G-Koffer leisten kann, wo er an Grenzen stößt und wie du Kasse, Einlass, Livestream und Gäste trennst.',
    datePublished: '2026-06-04',
    dateModified: '2026-12-25',
    readingMinutes: 6,
    teaser: 'Kasse, Einlass, Livestream und Gäste: wie du das Netz für deine Veranstaltung planst und wann ein 5G-Koffer dafür reicht.',
    lead: 'Ein 5G-Koffer bringt Kasse, Einlass und Produktion auch ohne Festanschluss online. Für Hunderte Gäste im WLAN reicht eine einzelne Mobilfunkverbindung dagegen oft nicht. Kläre deshalb zuerst, welche Anwendungen laufen müssen und wer das Netz benutzt.',
    related: ['internet-fuer-messestand', '5g-koffer-mieten-oder-kaufen', 'internet-am-filmset'],
    sections: [
      {
        h2: 'Was dein Event-WLAN leisten muss',
        p: ['Schreib alle Anwendungen auf und ordne sie nach Wichtigkeit. Kartenzahlung und Ticket-Scan brauchen wenig Daten, dürfen aber nicht ausfallen. Ein Livestream braucht dauerhaft Upload. Gäste-WLAN kann beides ausbremsen.'],
        bullets: [
          'Zuerst absichern: Kasse, Einlass und Kommunikation im Team',
          'Eigene Verbindung einplanen: Livestream und große Uploads',
          'Getrennt halten: WLAN für Gäste',
        ],
      },
      {
        h2: 'Volle Funkzelle: die Grenze jeder mobilen Lösung',
        p: [
          'Auch ein 5G-Koffer nutzt das öffentliche Mobilfunknetz. Sind viele Besucher in derselben Funkzelle, teilt er sich deren Kapazität. Eine gute Antenne und zwei SIM-Karten helfen, garantieren aber keine Bandbreite.',
          'Miss Empfang und Upload deshalb am Veranstaltungsort, möglichst in mehreren Netzen und bei ähnlichem Andrang. Hängt die Veranstaltung am Livestream, frag beim Betreiber der Halle zusätzlich nach einer Leitung.',
        ],
      },
      {
        h2: 'WLAN auf der Fläche verteilen',
        p: [
          'Stell den Koffer an einen trockenen Platz mit gutem Empfang und führe das Netz von dort weiter. Der 5G Case hat fünf Netzwerkanschlüsse. Ein 30 m langes Netzwerkkabel und ein WLAN-Repeater liegen bei. Kassen und Streaming-Technik schließt du am besten per Kabel an.',
          'Bei Open-Air-Veranstaltungen gehört der Koffer ins Fahrzeug, in den Container oder unter ein dichtes Dach. Er darf nicht bei Regen oder in feuchter Umgebung laufen.',
        ],
        bullets: ['Laufwege für Kabel festlegen und sichern', 'WLAN dort testen, wo Kasse und Einlass stehen', 'Auf großen Flächen mehrere Zugangspunkte einplanen'],
      },
      {
        h2: 'Ausfall einplanen',
        p: [
          'Der 5G Case nimmt SIM-Karten von zwei Anbietern auf. Fällt ein Netz aus, wechselt der Router auf das andere. Teste diesen Wechsel vor dem Einlass und kläre, wie Kasse und Ticket-Scan ohne Internet weiterlaufen.',
        ],
      },
      {
        h2: 'Event-WLAN mieten oder kaufen?',
        p: [
          'Für eine einzelne Veranstaltung liegt Mieten nahe. Wer regelmäßig Veranstaltungen ausstattet, sollte den Kauf durchrechnen. Die Entscheidungshilfe steht unter [5G-Koffer mieten oder kaufen](/ratgeber/5g-koffer-mieten-oder-kaufen), die Preise findest du in den [häufigen Fragen](/#faq).',
          'Brauchst du WLAN für viele Hundert Gäste, ist ein Dienstleister mit eigener Netzplanung die bessere Adresse. Der 5G-Koffer kann dann Kasse und Produktion unabhängig vom Gäste-WLAN versorgen.',
        ],
      },
      {
        h2: 'Sonderfall Messe',
        p: [
          'Auf Messen gelten eigene Regeln für WLAN am Stand. Manche Veranstalter verlangen eine Anmeldung oder untersagen eigene Hotspots. Lies dazu vor der Buchung den Ratgeber [Internet am Messestand](/ratgeber/internet-fuer-messestand).',
        ],
      },
    ],
    faq: [
      { q: 'Reicht ein 5G-Koffer für ein ganzes Event?', a: 'Für Kasse, Einlass und ein kleines Team kann er reichen. Für WLAN mit vielen Hundert Gästen brauchst du mehrere Zugangspunkte und mehr Bandbreite, als eine einzelne Mobilfunkverbindung sicher liefert.' },
      { q: 'Wie schütze ich Kasse und Ticketing vor Ausfall?', a: 'Trenne sie vom Gäste-WLAN und nutze SIM-Karten von zwei Anbietern. Kläre außerdem, ob Kassen- und Ticketsystem zeitweise offline arbeiten können.' },
      { q: 'Brauche ich für Event-WLAN einen Festanschluss?', a: 'Nicht unbedingt. Mit gutem Mobilfunkempfang genügt oft ein 5G-Router. Für einen wichtigen Livestream oder sehr viele Gäste ist eine Leitung die sicherere Wahl.' },
    ],
  },
  {
    slug: 'mobiles-wlan-servicetechniker',
    keyword: 'mobiles Internet Servicetechniker',
    title: 'Mobiles WLAN für Servicetechniker: Diagnose & Fernzugriff ohne Kundennetz',
    metaTitle: 'Mobiles WLAN für Servicetechniker — unabhängig vom Kundennetz',
    metaDescription:
      'Servicetechniker brauchen vor Ort Internet, das nicht vom Kundennetz abhängt. So sichern Sie Fernwartung, Diagnose und Cloud-Zugriff mit einem mobilen 5G-Koffer.',
    datePublished: '2026-06-04',
    dateModified: '2026-09-15',
    readingMinutes: 4,
    teaser: 'Warum eigenes Netz im Außendienst schneller und sicherer ist als das WLAN des Kunden.',
    lead: 'Servicetechniker stehen oft vor verschlossenen Kundennetzen: kein Gastzugang, Firewall, IT nicht erreichbar. Ein eigenes mobiles Netz macht den Außendienst unabhängig — für Diagnose, Fernwartung und Cloud-Zugriff direkt an der Maschine.',
    related: ['wie-funktioniert-ein-5g-internetkoffer', 'internet-ausfall-ueberbruecken', 'mobiles-internet-baustelle'],
    sections: [
      {
        h2: 'Das Kundennetz ist kein verlässlicher Partner',
        p: [
          'Auf den Gastzugang des Kunden zu hoffen, kostet Zeit und scheitert oft an Sicherheitsrichtlinien. Mit einem eigenen Netz bist du schnell online, unabhängig davon, ob die Kunden-IT mitspielt.',
        ],
      },
      {
        h2: 'Sicher per VPN & Fernwartung',
        p: [
          'Ein eigenes Netz trennt deine Geräte sauber vom Kundennetz und erlaubt sichere VPN-Verbindungen ins eigene Backend. Fernwartung, Software-Updates und Zugriff auf Wartungsportale laufen über deine kontrollierte Verbindung.',
        ],
        bullets: ['Unabhängig von Kunden-Firewall und Gast-WLAN', 'Saubere Trennung vom Kundennetz', 'VPN/Fernzugriff ins eigene System'],
      },
      {
        h2: 'Klein, schnell, akkubetrieben',
        p: [
          'Für den Außendienst zählt: aufstellen, einschalten, arbeiten. Ein 5G-Koffer kommt vorkonfiguriert, läuft an Netz, Werkzeugakku oder Kfz-Buchse und versorgt Laptop, Diagnosegerät und Tablet gleichzeitig, auch in Maschinenhalle oder Keller.',
        ],
      },
    ],
    faq: [
      { q: 'Warum nicht einfach den Handy-Hotspot nutzen?', a: 'Für eine einzelne Verbindung reicht das, aber Diagnosegerät, Laptop und Tablet zusammen plus stabile VPN-Verbindung überfordern den Hotspot schnell. Ein Koffer liefert Reichweite, mehrere Geräte und Ausfallschutz.' },
      { q: 'Komme ich damit an Maschinen in Kellern oder Hallen?', a: 'Ja, wenn du den Koffer dort aufstellst, wo Empfang ist (die Poynting 5G-Panelantenne sitzt im Kofferdeckel). Von dort verteilst du das Netz per WLAN oder mit dem 30 m LAN-Kabel bis an die Maschine im Keller oder in der Halle.' },
    ],
  },
  {
    slug: 'internet-am-filmset',
    keyword: 'Internet Filmset',
    title: 'Internet am Filmset & bei Outdoor-Produktionen',
    metaTitle: 'Internet am Filmset — stabiler Upload bei Outdoor-Produktionen',
    metaDescription:
      'Dailies hochladen, remote review, Cloud-Workflows: So sichern Sie am Set und bei Outdoor-Drehs eine stabile Internetverbindung mit einem mobilen 5G-Koffer.',
    datePublished: '2026-06-04',
    dateModified: '2026-09-15',
    readingMinutes: 4,
    teaser: 'Daten-Offload, Remote-Review und Streaming vom Set — auch dort, wo keine Leitung liegt.',
    lead: 'Moderne Filmproduktion ist datenintensiv: Dailies hochladen, Remote-Review mit Kunden, Cloud-Backup direkt vom Set. Genau dort, wo gedreht wird, gibt es aber selten eine Leitung. So bleibt die Produktion auch im Nirgendwo angebunden.',
    related: ['wlan-fuer-events', 'outdoor-5g-koffer', '5g-koffer-mieten-oder-kaufen'],
    sections: [
      {
        h2: 'Upload ist König',
        p: [
          'Am Set geht es weniger um Download als um stabilen Upload großer Datenmengen. Wie viel Upload möglich ist, hängt von Netz und Standort ab. Ein Koffer mit Dual-SIM und automatischem Failover wechselt auf die zweite SIM, wenn ein Netz ausfällt.',
        ],
      },
      {
        h2: 'Ein Netz für das ganze Team',
        p: [
          'Video-Village, DIT-Station, Regie und Aufnahmeleitung sind über das Set verteilt. Statt jedem einen eigenen Hotspot zu geben, spannt ein Koffer ein gemeinsames Netz auf, per Dual-Band-WLAN und bei Bedarf per LAN-Kabel (30 m im Lieferumfang). Alle ziehen aus derselben stabilen Quelle.',
        ],
        bullets: ['DIT-Daten-Offload in die Cloud', 'Remote-Review mit Kunden/Producer', 'Streaming und Live-Monitoring'],
      },
      {
        h2: 'Strom und Aufstellung bei Außendrehs',
        p: [
          'Drehs finden oft fernab jeder Steckdose statt. Der 5G Case läuft an Werkzeugakku oder an der 12-V-Kfz-Buchse des Produktionsfahrzeugs, ganz ohne Generator. Aufgestellt wird er trocken und geschützt, etwa im Fahrzeug oder an der DIT-Station: Betrieb mit geöffnetem Deckel bei 0 bis 35 °C, nicht bei Regen. Für den Transport den Akku entnehmen.',
        ],
      },
    ],
    faq: [
      { q: 'Reicht die Bandbreite für Dailies-Upload?', a: 'Das hängt von Netz und Standort ab; vor dem Dreh lohnt ein Empfangstest am Set. Dual-SIM mit automatischem Failover sichert gegen den Ausfall eines Netzes ab. In echten Funklöchern lässt sich Satellit ergänzen.' },
      { q: 'Kann das ganze Team ein Netz nutzen?', a: 'Ja, der Koffer verteilt ein gemeinsames WLAN über das Set, sodass Video-Village, DIT und Regie aus einer Quelle arbeiten.' },
    ],
  },
  {
    slug: 'wie-funktioniert-ein-5g-internetkoffer',
    keyword: 'wie funktioniert Internetkoffer',
    title: 'Wie funktioniert ein 5G-Internetkoffer? Technik, Akku, SIM & Reichweite',
    metaTitle: 'Wie funktioniert ein 5G-Internetkoffer? Einfach erklärt',
    metaDescription:
      'Was steckt in einem 5G-Internetkoffer und wie kommt das Internet ins Gerät? Router, Antenne, SIM, Akku und Reichweite verständlich erklärt.',
    datePublished: '2026-06-04',
    dateModified: '2026-09-15',
    readingMinutes: 5,
    teaser: 'Router, Antenne, SIM, Akku — was im Koffer steckt und wie aus Mobilfunk ein stabiles WLAN wird.',
    lead: 'Ein 5G-Internetkoffer klingt komplex, ist im Kern aber einfach: Er empfängt Mobilfunk und verteilt ihn als WLAN und LAN weiter — wie ein WLAN-Router, nur mobil, robust und ohne festen Anschluss. So funktioniert er Schritt für Schritt.',
    related: ['outdoor-5g-koffer', 'mobiles-internet-baustelle', 'mobiles-wlan-servicetechniker'],
    sections: [
      {
        h2: 'Der Router im Inneren',
        p: [
          'Herzstück ist ein Industrie-Mobilfunkrouter (im 5G Case ein Teltonika RUTX50). Er nimmt das 5G-/LTE-Signal auf und stellt daraus ein WLAN- und LAN-Netz bereit, mit dem sich Laptops, Tablets, Kameras und Maschinen verbinden, genau wie zu Hause am Router.',
        ],
      },
      {
        h2: 'Antenne & Reichweite',
        p: [
          'Im 5G Case sitzt eine Poynting 5G-Panelantenne im Kofferdeckel. Den Koffer stellst du dort auf, wo Empfang ist, und verteilst das Netz von dort per Dual-Band-WLAN oder per LAN: Der Router hat 5 × Gigabit-Ethernet, ein 30 m langes Netzwerkkabel liegt bei, um z. B. in den Keller oder andere Etagen zu kommen. Am Ende des Kabels kannst du den mitgelieferten Cudy RE3000 als Access Point setzen: Dort steht dann ein eigenes Wi-Fi-6-Netz, sofern eine Steckdose vorhanden ist. Wie weit das WLAN reicht, hängt von Umgebung und Bebauung ab.',
        ],
      },
      {
        h2: 'SIM & Dual-SIM-Failover',
        p: [
          'Der Koffer nimmt SIM-Karten der Mobilfunkbetreiber auf. Der 5G Case hat Dual-SIM mit automatischem Failover: Fällt ein Netz aus, wechselt der Router automatisch auf die zweite SIM, der Nutzer merkt davon nichts.',
        ],
        bullets: ['Zwei SIM-Karten, auch von verschiedenen Anbietern', 'Automatisches Umschalten bei Ausfall', 'Fernverwaltung der Konfiguration möglich'],
      },
      {
        h2: 'Strom & Akku',
        p: [
          'Betrieben wird der Koffer per Netz, Akku oder Fahrzeug. Der 5G Case nimmt Netzstrom (100 bis 240 V), Werkzeugakkus von 18 bis 36 V über einen Akku-Adapter oder die 12-V-Kfz-Steckdose. Akkubetrieb ist der Grund, warum er auch dort läuft, wo es keine Steckdose gibt, etwa auf der Baustelle.',
        ],
      },
      {
        h2: 'So läuft die Inbetriebnahme',
        p: [
          'In der Praxis heißt das: Koffer öffnen, Strom anschließen, Drehwahlschalter auf die Stromquelle stellen und mit dem WLAN oder per LAN-Kabel verbinden. Der Router kommt vorkonfiguriert, ein Techniker ist nicht nötig.',
        ],
      },
    ],
    faq: [
      { q: 'Brauche ich technisches Wissen, um den Koffer zu nutzen?', a: 'Grundkenntnisse genügen: Strom anschließen, Stromquelle wählen, mit dem WLAN verbinden. Der Router wird vorkonfiguriert geliefert.' },
      { q: 'Welche SIM-Karte brauche ich?', a: 'Eine Daten-SIM eines Mobilfunkanbieters. Mit Dual-SIM lassen sich zwei Anbieter kombinieren: fällt ein Netz aus, wechselt der Router automatisch auf die zweite SIM.' },
      { q: 'Wie groß ist die Reichweite?', a: 'Die WLAN-Reichweite hängt von Umgebung, Bebauung und Endgeräten ab, eine pauschale Meterzahl nennen wir deshalb nicht. Für feste Punkte gibt es zusätzlich LAN, mit 30 m Netzwerkkabel im Lieferumfang. Der beiliegende Cudy RE3000 Wi-Fi-6-Mesh-Repeater bringt das WLAN weiter, drahtlos oder per Kabel als Access Point.' },
    ],
  },
  {
    slug: 'outdoor-5g-koffer',
    keyword: 'Outdoor 5G Koffer',
    title: 'Outdoor-5G-Koffer: Kaufkriterien für mobiles Baustellen-Internet',
    metaTitle: 'Outdoor-5G-Koffer: Kaufkriterien für Baustelle und Außeneinsatz',
    metaDescription:
      'Mobiles Internet für Baustelle und Außeneinsatz: Schutzarten verständlich erklärt, dazu Stromversorgung, Temperaturbereich, Antenne und Dual-SIM als Kaufkriterien.',
    datePublished: '2026-06-04',
    dateModified: '2026-11-09',
    readingMinutes: 5,
    teaser: 'Die Kaufkriterien für mobiles Internet auf Baustelle und Außenstelle: Schutzart, Strom, Temperatur, Antenne.',
    lead: 'Soll der 5G-Koffer auf der Baustelle, auf dem Event-Gelände oder an einer Außenstelle Netz liefern, entscheiden ein paar Kennwerte über Erfolg oder Frust. Diese Kriterien solltest du vor dem Kauf prüfen, und so ordnet sich der 5G Case von Case Connect ein.',
    related: ['mobiles-internet-baustelle', 'wie-funktioniert-ein-5g-internetkoffer', 'internet-am-filmset'],
    sections: [
      {
        h2: 'Schutzarten: was die IP-Kennziffern bedeuten',
        p: [
          'Die IP-Schutzart nach DIN EN 60529 besteht aus zwei Ziffern. Die erste beschreibt den Schutz gegen Fremdkörper und Staub, die zweite den Schutz gegen Wasser. IP54 steht etwa für Staubschutz und Schutz gegen Spritzwasser, IP65 für Staubdichtheit und Schutz gegen Strahlwasser, IP67 für Staubdichtheit und Schutz beim zeitweiligen Untertauchen.',
          'Wichtig: Eine Schutzart gilt nur für den Zustand, in dem sie geprüft wurde, meist mit geschlossenem Gehäuse. Ein Koffer, der im Betrieb geöffnet sein muss, damit Wärme abziehen kann, ist im Betrieb nicht gegen Regen geschützt. Frag deshalb immer nach den Betriebsbedingungen des Herstellers, nicht nur nach der Kennziffer.',
        ],
      },
      {
        h2: 'Betriebsbedingungen beim 5G Case',
        p: [
          'Der 5G Case steckt in einem robusten PARAT-Systemkoffer, gefertigt von PARAT in Waldkirchen. Ausgelegt ist er für den Betrieb mit geöffnetem Deckel und geöffnetem Staufach in trockener Umgebung bei 0 bis 35 °C. Bei Regen oder in feuchter Umgebung darf er nicht betrieben werden. Auf der Baustelle heißt das: aufstellen im Baucontainer, im Rohbau unter Dach oder im Fahrzeug und von dort per WLAN oder LAN-Kabel verteilen.',
          'Das fertige 5G Case hat keine IP-Zertifizierung als Gesamtsystem; nur die leere Kofferschale PARAT PROTECT 20 ist IP67-zertifiziert, was wegen der Anschlussdurchbrüche und des Betriebs mit geöffnetem Deckel nicht für das fertige Gerät gilt.',
        ],
        bullets: [
          'Betrieb mit geöffnetem Deckel und Staufach (Wärmeabfuhr)',
          'Umgebungstemperatur 0 bis 35 °C',
          'Nicht bei Regen oder in feuchter Umgebung betreiben',
          'Akku bei Transport entnehmen',
        ],
      },
      {
        h2: 'Akku & Stromversorgung',
        p: [
          'Ohne Steckdose zählt die Stromversorgung. Achte darauf, welche Quellen der Koffer akzeptiert und ob er mit Akkus läuft, die im Betrieb ohnehin vorhanden sind. Wie lange ein Akku reicht, hängt von Akkugröße und Last ab; eine pauschale Laufzeit ist deshalb wenig aussagekräftig.',
          'Der 5G Case läuft an drei Quellen: Netz (100 bis 240 V), Werkzeugakkus von 18 bis 36 V über den Brennenstuhl MULTI Battery Adapter (Adapter für neun Akkusysteme, z. B. Makita, Milwaukee oder DeWalt) und die 12-V-Kfz-Steckdose. Der Akku wird nicht im Koffer geladen, sondern mit dem Originalladegerät.',
        ],
        bullets: ['Mehrere Stromquellen: Netz, Akku, Fahrzeug', 'Akkusystem, das im Betrieb schon vorhanden ist', 'Ersatzakkus für lange Tage einplanen'],
      },
      {
        h2: 'Antenne & Verteilung vor Ort',
        p: [
          'Eine gute Antenne entscheidet, ob am Rand der Abdeckung noch nutzbares Signal ankommt. Im 5G Case sitzt eine Poynting 5G-Panelantenne (A-PANL-0431) im Kofferdeckel: 410 bis 6000 MHz, 7,8 dBi, mit allen vier Mobilfunkpfaden des Routers belegt (4×4 MIMO) und einer integrierten GNSS-Antenne. Das ist der Unterschied zu zwei Stabantennen am Routergehäuse. Vor Ort verteilt der Teltonika RUTX50 das Netz per Dual-Band-WLAN; wie weit das reicht, hängt von Umgebung und Bebauung ab. Für Maschinen, Kameras oder andere Etagen gibt es 5 × Gigabit-Ethernet und ein 30 m langes Cat6-Kabel im Lieferumfang.',
        ],
      },
      {
        h2: 'Dual-SIM & Verwaltung',
        p: [
          'Für verlässlichen Betrieb sollte der Koffer zwei SIM-Karten aufnehmen, bei Ausfall automatisch umschalten (Dual-SIM mit Failover) und sich aus der Ferne verwalten lassen. Beim 5G Case übernimmt das Teltonika RMS, die 10-Jahres-Lizenz ist inklusive. So lässt sich der Status prüfen, ohne vor Ort zu sein.',
        ],
      },
    ],
    faq: [
      { q: 'Was bedeutet IP67?', a: 'IP67 steht für staubdicht (6) und Schutz beim zeitweiligen Untertauchen (7). Die Angabe gilt für das geprüfte, in der Regel geschlossene Gehäuse. Für den Betrieb zählen die Betriebsbedingungen des Herstellers.' },
      { q: 'Kann der 5G Case im Regen betrieben werden?', a: 'Nein. Der 5G Case ist für den Betrieb mit geöffnetem Deckel in trockener Umgebung bei 0 bis 35 °C ausgelegt. Bei Regen oder in feuchter Umgebung darf er nicht betrieben werden. Stell ihn geschützt auf, etwa im Baucontainer oder im Fahrzeug, und verteile das Netz per WLAN oder LAN-Kabel.' },
      { q: 'Wie lange läuft der Koffer mit Akku?', a: 'Das hängt von Akkugröße und Last ab, deshalb nennen wir keine pauschale Laufzeit. Für lange Einsätze empfiehlt sich Netz- oder Kfz-Betrieb oder ein Ersatzakku.' },
      { q: 'Wie wichtig ist die Antenne?', a: 'Sehr, denn sie entscheidet, ob im Randbereich der Abdeckung überhaupt noch nutzbares Signal ankommt. Eine gute Antenne schlägt oft mehr Sendeleistung.' },
    ],
  },
  {
    slug: 'internet-fuer-messestand',
    keyword: 'Internet Messestand',
    title: 'Internet am Messestand: Welche WLAN-Regeln gelten und was du mitbringen darfst',
    metaTitle: 'Internet und WLAN am Messestand',
    metaDescription:
      'Eigenes WLAN am Messestand? Viele Messen verlangen eine Anmeldung, manche verbieten Hotspots. Regeln, Alternativen und Checkliste für Aussteller.',
    datePublished: '2026-07-02',
    dateModified: '2026-12-25',
    readingMinutes: 5,
    teaser: 'Eigenes WLAN am Stand ist nicht überall erlaubt. Was Messen vorschreiben und wie du Kasse, Demo und Lead-Scanner sicher online bringst.',
    lead: 'Bevor du einen Hotspot oder 5G-Koffer für den Messestand einplanst, lies die technischen Richtlinien der Messe. Viele Veranstalter regeln eigenes WLAN genau, einzelne untersagen es. Danach entscheidest du zwischen Hallen-WLAN, gebuchter Leitung und eigenem Mobilfunk.',
    related: ['wlan-fuer-events', '5g-koffer-mieten-oder-kaufen', 'wie-funktioniert-ein-5g-internetkoffer'],
    sections: [
      {
        h2: 'Darf ich am Messestand eigenes WLAN betreiben?',
        p: [
          'Das entscheidet die jeweilige Messe. Die deutschen Messegesellschaften haben dafür einen [gemeinsamen Leitfaden](https://www.messefrankfurt.com/content/dam/messefrankfurt-redaktion/corporate/services/service-documents/wlan-auf-messen.pdf) veröffentlicht. Er verlangt unter anderem:',
        ],
        bullets: [
          'WLAN nur im 2,4-GHz-Bereich, auf Kanal 1, 6 oder 11',
          'Höchstens -80 dBm Signalstärke an der Standgrenze',
          'Netzwerkname mit der Standnummer am Anfang oder unsichtbar',
          'Keine Kanalbündelung',
          'Andere Sender nur nach Absprache',
        ],
      },
      {
        h2: 'Zwei Beispiele: Hamburg und Freiburg',
        p: [
          'Die Hamburg Messe [untersagt Ausstellern eigene Hotspots über Mobilfunkgeräte](https://www.hamburg-messe.de/fileadmin/hmc/pdf/hmc_wlan_uebersicht.pdf) (Stand Mai 2024). Dort gibt es ein kostenloses Basis-WLAN mit 200 MB pro Tag. Das Upgrade mit 1 GB kostet 20 € pro Tag, für Aussteller gibt es weitere Pakete.',
          'In Freiburg ist eigenes WLAN [anmelde- und genehmigungspflichtig](https://messe.freiburg.de/fileadmin/user_upload/Messe/Info-Center/Downloads/Allgemeine_Informationen/Messe_Freiburg_Richtlinien_Wlan.pdf). Die Messe weist die Kanäle zu und kann störende Netze abschalten.',
        ],
      },
      {
        h2: 'Hallen-WLAN, Leitung oder Mobilfunk?',
        p: [
          'Für E-Mails und einfache Webseiten kann das WLAN der Messe genügen. Brauchst du eine garantierte Bandbreite, empfiehlt der Leitfaden der Messegesellschaften eine Leitung. Bestell sie zusammen mit dem Strom für den Stand.',
          'Ein eigener Mobilfunkrouter macht dich vom Hallen-WLAN unabhängig, sofern die Messe ihn erlaubt. Er teilt sich die Funkzelle aber mit den Besuchern. Teste den Empfang deshalb vorher und verlass dich bei einer Live-Demo nicht allein darauf.',
        ],
      },
      {
        h2: 'So setzt du einen 5G-Koffer am Stand ein',
        p: [
          'Frag die Messe schriftlich, ob ein Mobilfunkrouter mit oder ohne WLAN zulässig ist. Der 5G Case kann Kasse, Laptop und Display auch per Netzwerkkabel versorgen. Er hat fünf Netzwerkanschlüsse, ein 30 m langes Kabel liegt bei.',
          'Mit zwei SIM-Karten wechselt der Router bei einem Netzausfall auf den anderen Anbieter. Ob sich für deine Termine Miete oder Kauf eignet, klärt der Ratgeber [5G-Koffer mieten oder kaufen](/ratgeber/5g-koffer-mieten-oder-kaufen).',
        ],
      },
      {
        h2: 'Checkliste vor der Messe',
        p: ['Diese Punkte solltest du vor dem Aufbau geklärt haben:'],
        bullets: [
          'Technische Richtlinien und Anmeldefrist für WLAN geprüft',
          'Bedarf notiert: Kartenzahlung, Lead-Scanner, Demo, Stream',
          'Leitung bestellt, wenn die Demo davon abhängt',
          'Demo zusätzlich als Offline-Version dabei',
          'Kartenzahlung am Stand vor Messebeginn getestet',
        ],
      },
    ],
    faq: [
      { q: 'Funktioniert 5G in einer vollen Messehalle?', a: 'Das hängt von Halle, Netz und Andrang ab. Der Koffer teilt sich die Funkzelle mit den Besuchern. Ein Test vor Ort hilft, eine garantierte Bandbreite bietet nur eine Leitung.' },
      { q: 'Muss ich mein WLAN bei der Messe anmelden?', a: 'Oft ja. Die Messegesellschaften halten Formulare für die Anmeldung eigener Access Points bereit. Einzelne Messen untersagen eigene Hotspots ganz. Maßgeblich sind die Richtlinien deiner Veranstaltung.' },
      { q: 'Was kostet WLAN auf der Messe?', a: 'Das unterscheidet sich je Messe. In Hamburg ist das Basis-WLAN kostenlos, das Upgrade kostet 20 € pro Tag (Stand Mai 2024). Den aktuellen Preis findest du im Bestellportal deiner Messe.' },
    ],
  },
  {
    slug: 'internet-ausfall-ueberbruecken',
    keyword: 'Internet-Ausfall überbrücken',
    title: 'Internet-Ausfall überbrücken: so bleibt der Betrieb online',
    metaTitle: 'Internet-Ausfall überbrücken — Backup-Leitung per 5G-Koffer',
    metaDescription:
      'Fällt die Firmenleitung aus, steht der Betrieb: keine Kasse, kein ERP, keine Telefonie. So überbrückst du einen Internet-Ausfall schnell mit einem 5G-Koffer als Backup.',
    datePublished: '2026-07-02',
    dateModified: '2026-09-11',
    readingMinutes: 5,
    teaser: 'Ein Bagger kappt das Glasfaserkabel, der Provider hat eine Störung, und die ganze Firma steht. Ein 5G-Koffer als Backup bringt den Betrieb schnell wieder online.',
    lead: 'Moderne Betriebe hängen komplett am Netz: Warenwirtschaft, Kasse, Cloud-Software, VoIP-Telefonie und Kartenzahlung. Fällt die Hauptleitung aus — Bauarbeiten, Provider-Störung, defekter Router — kostet jede Stunde bares Geld. Ein 5G-Koffer als vorbereitetes Backup überbrückt den Ausfall sofort, ohne Technikertermin.',
    related: ['wie-funktioniert-ein-5g-internetkoffer', 'mobiles-wlan-servicetechniker', '5g-koffer-mieten-oder-kaufen'],
    sections: [
      {
        h2: 'Was ein Internet-Ausfall wirklich kostet',
        p: [
          'Steht die Leitung, steht meist der ganze Betrieb: Die Kasse nimmt keine Kartenzahlung mehr an, das Cloud-ERP ist nicht erreichbar, VoIP-Telefone sind tot und Mitarbeiter im Homeoffice oder Servicetechniker sind abgeschnitten. Provider-Entstörungen dauern oft Stunden bis Tage — Zeit, die sich kaum ein Betrieb leisten kann.',
        ],
        bullets: ['Kasse & Kartenzahlung fallen aus', 'Cloud-Software und ERP nicht erreichbar', 'VoIP-Telefonie tot', 'Entstörung dauert Stunden bis Tage'],
      },
      {
        h2: 'Der 5G-Koffer als sofortiges Backup',
        p: [
          'Ein 5G-Koffer steht griffbereit im Schrank und ist schnell aktiv: Strom anschließen, einschalten, per LAN an den Firmenrouter oder Switch hängen, und der Betrieb ist über Mobilfunk wieder online. Weil der Koffer mehrere Netze nutzen kann, ist er auch dann verfügbar, wenn ein einzelnes Netz gestört ist.',
        ],
        bullets: ['Vorkonfiguriert geliefert', 'An Router/Switch angeschlossen: die ganze Firma nutzt es', 'Mehrere Mobilfunknetze als Absicherung'],
      },
      {
        h2: 'Automatisches Failover vs. Koffer im Schrank',
        p: [
          'Große Standorte binden ein Backup fest als automatisches Failover ein — fällt die Hauptleitung, schaltet der Router selbsttätig auf Mobilfunk um. Für kleinere Betriebe und Filialen reicht oft der Koffer im Schrank, der im Ernstfall in Minuten eingesteckt wird. Beides ist mit einem 5G-Koffer möglich.',
        ],
      },
      {
        h2: 'Vorbereitet statt überrascht',
        p: [
          'Der Unterschied zwischen einem teuren Stillstand und einer kurzen Störung ist Vorbereitung. Ein Koffer, der bereit liegt und dessen Bedienung das Team kennt, macht aus einem Ausfall eine Randnotiz. Wer nur selten ein Backup braucht, mietet für die Störungsdauer — wer Ausfallsicherheit dauerhaft will, kauft.',
        ],
      },
    ],
    faq: [
      { q: 'Wie schnell ist der Koffer im Ausfall einsatzbereit?', a: 'Schnell und ohne Technikertermin: Strom anschließen, einschalten und per LAN an den Router hängen. Der Router im Koffer kommt vorkonfiguriert, die Firmengeräte sind dann wieder über Mobilfunk online.' },
      { q: 'Nutzt bei einem Ausfall die ganze Firma den Koffer oder nur ein Gerät?', a: 'Die ganze Firma. Am Router oder Switch angeschlossen versorgt der Koffer das komplette Netzwerk — Kassen, Rechner, Telefone und WLAN wie gewohnt.' },
      { q: 'Lohnt sich ein Koffer, wenn selten etwas ausfällt?', a: 'Gerade dann: Ein einziger vermiedener Ausfalltag kostet meist mehr als der Koffer. Wer nur die Störung überbrücken will, mietet ihn für die Ausfalldauer.' },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
