// Texte der Startseite und der Seiten /technik und /zubehoer.
// {preis} wird aus lib/products.ts eingesetzt, damit der Preis nur dort steht.
import { PRODUCTS } from '@/lib/products';
import type { Language } from './translations';

interface Abschnitt {
  titel: string;
  text: string;
}

export interface Story {
  hero: {
    titel_frage: string;
    titel_antwort: string;
    text: string;
    cta_anfrage: string;
    cta_produkt: string;
    preis: string;
  };
  frage: string;
  antwort: string;
  szene_start: Abschnitt;
  szene_auf: { titel: string; schritte: Abschnitt[] };
  szene_laeuft: Abschnitt;
  orte: { titel: string; messe: Abschnitt; service: Abschnitt; hinweis_messe: string };
  produkt: Abschnitt & { punkte: Abschnitt[]; link_technik: string; link_zubehoer: string };
  grenzen: Abschnitt;
  kauf: Abschnitt & { link_beratung: string };
  feierabend: Abschnitt;
  technik_seite: Abschnitt & { meta_titel: string; meta_beschreibung: string };
  zubehoer_seite: Abschnitt & { meta_titel: string; meta_beschreibung: string };
  alt: {
    hero: string;
    frage: string;
    aufklappen: string;
    laeuft: string;
    messe: string;
    service: string;
    feierabend: string;
  };
}

const ROH: Record<Language, Story> = {
  de: {
    hero: {
      titel_frage: "Gibt’s hier WLAN?",
      titel_antwort: 'Läuft.',
      text: 'Der 5G-Koffer bringt Internet auf die Baustelle, an den Messestand und zum Serviceeinsatz. Vor Ort braucht er Mobilfunkempfang oder einen Internetanschluss wie Starlink.',
      cta_anfrage: 'Angebot anfragen',
      cta_produkt: '5G-Koffer ansehen',
      preis: '{preis} zzgl. MwSt.',
    },
    frage: "Gibt’s hier WLAN?",
    antwort: 'Läuft.',
    szene_start: {
      titel: 'Der Kaffee ist schon da',
      text: "Morgens im Baucontainer ist der Kaffee fertig. Der Festnetzanschluss fehlt noch. Alle haben dieselbe Frage an Ihren Techniker: „Gibt’s hier WLAN?“",
    },
    szene_auf: {
      titel: 'Ein Dreh am Schalter',
      schritte: [
        {
          titel: 'Aufklappen',
          text: 'Ihr Techniker stellt den Koffer mit dem roten Griff auf den Tisch und klappt Deckel und Staufach auf.',
        },
        {
          titel: 'Schalter drehen',
          text: 'Er wählt die Stromquelle am Schalter. Bei Netzbetrieb zusätzlich den Netzschalter einschalten. Grün signalisiert Strom am Router.',
        },
        {
          titel: 'Verbinden',
          text: 'Die Geräte gehen per WLAN oder Netzwerkkabel online. Ihr Techniker sagt nur: „Läuft.“',
        },
      ],
    },
    szene_laeuft: {
      titel: 'Der Plan ist da. Der Kaffee noch warm.',
      text: 'Der Bauplan lädt auf dem Tablet. Auch die Kamera ist online. Am Bürorechner im Container geht die Arbeit weiter. Ihr Techniker trinkt Kaffee.',
    },
    orte: {
      titel: 'Die Frage kommt mit',
      messe: {
        titel: 'Der Stand hat noch keine Wände',
        text: 'Beim Aufbau lehnt die Standwand noch an der Transportkiste. „Gibt’s hier WLAN?“ Auf dem Tablet lädt die Seite. Ihr Techniker sagt nur: „Läuft.“',
      },
      service: {
        titel: 'Das Notebook steht schon',
        text: "Im Technikraum ist das Notebook schon aufgeklappt. „Gibt’s hier WLAN?“ Ihr Techniker verbindet es für die Diagnose. „Läuft.“",
      },
      hinweis_messe: 'Klären Sie vorab mit dem Veranstalter, ob eigene WLAN- oder Mobilfunk-Hotspots erlaubt sind, denn manche Messen untersagen sie.',
    },
    produkt: {
      titel: '5G Case Standard',
      text: 'Der 5G-Koffer kommt vorkonfiguriert. Sie wählen die beiden SIM-Karten selbst. Der Teltonika RUTX50 wechselt bei Netzausfall automatisch auf die andere SIM-Karte.',
      punkte: [
        {
          titel: 'Zwei SIM-Karten',
          text: '5G (SA/NSA) mit Rückfall auf 4G LTE.',
        },
        {
          titel: 'Stromversorgung',
          text: 'Per Steckdose oder 12-V-Kfz-Anschluss. Auch per 18-V-Werkzeugakku möglich. Akku und Adapter separat.',
        },
        {
          titel: 'Anschlüsse und WLAN',
          text: 'Fünf Gigabit-Ethernet-Ports und Dual-Band-WLAN.',
        },
        {
          titel: 'Antenne im Deckel',
          text: 'Die Poynting-Panelantenne sitzt im Kofferdeckel.',
        },
        {
          titel: 'Fernverwaltung',
          text: 'Teltonika RMS mit 10-Jahres-Lizenz ist enthalten.',
        },
        {
          titel: 'Koffer von PARAT',
          text: 'Der Koffer wird in Waldkirchen gefertigt.',
        },
      ],
      link_technik: 'Technische Daten ansehen',
      link_zubehoer: 'Zubehör ansehen',
    },
    grenzen: {
      titel: 'Was der Betrieb voraussetzt',
      text: 'Für 5G und LTE brauchen Sie Mobilfunkempfang am Standort. Fehlt der Empfang, können Sie zum Beispiel Starlink am WAN-Port anschließen. Betreiben Sie den Koffer nur trocken und bei 0 bis 35 °C. Lassen Sie Deckel und Staufach dabei offen.',
    },
    kauf: {
      titel: '5G Case Standard für Ihren Betrieb',
      text: 'Der vorkonfigurierte Koffer kostet {preis} zzgl. MwSt.',
      link_beratung: 'Beratung anfragen',
    },
    feierabend: {
      titel: 'Die Tasse bleibt da',
      text: 'Abends klappt Ihr Techniker den Koffer zu. Er nimmt ihn am roten Griff und fährt zum nächsten Einsatz.',
    },
    technik_seite: {
      titel: 'Technische Daten zum 5G Case Standard',
      text: 'Der Teltonika RUTX50 unterstützt 5G (SA/NSA) und 4G LTE. Bei Netzausfall wechselt der Router automatisch auf die zweite SIM-Karte.',
      meta_titel: '5G Case Standard | Technische Daten',
      meta_beschreibung: 'Teltonika RUTX50 mit 5G (SA/NSA) und 4G LTE. Zwei SIM-Karten, fünf Gigabit-Ethernet-Ports und Dual-Band-WLAN.',
    },
    zubehoer_seite: {
      titel: 'Zubehör zum 5G Case Standard',
      text: 'Ein 30 m langes Netzwerkkabel ist dabei. Der mitgelieferte WLAN-Repeater braucht eine Steckdose. 18-V-Werkzeugakku und Adapter sind separat erhältlich.',
      meta_titel: '5G Case Standard | Zubehör',
      meta_beschreibung: '30 m Netzwerkkabel und WLAN-Repeater sind dabei. Der Repeater braucht eine Steckdose. Werkzeugakku und Adapter sind separat.',
    },
    alt: {
      hero: 'Ein Techniker trägt im Morgengrauen den geschlossenen Koffer am roten Griff über die Baustelle.',
      frage: 'Drei Kollegen im Baucontainer schauen den Techniker fragend an. Der geschlossene Koffer steht auf dem Tisch.',
      aufklappen: 'Eine Hand liegt am Drehschalter des offenen Koffers. Die grüne Lampe leuchtet.',
      laeuft: 'Im hellen Baucontainer arbeiten Kollegen an Tablet und Rechner. Der Techniker trinkt neben dem offenen Koffer Kaffee.',
      messe: 'Ein Techniker steht neben dem offenen Koffer an einem Messestand im Aufbau.',
      service: 'Ein Techniker arbeitet im Technikraum am Notebook. Neben ihm steht der offene Koffer.',
      feierabend: 'Ein Techniker geht im Abendlicht mit dem geschlossenen Koffer zum Transporter.',
    },
  },
  en: {
    hero: {
      titel_frage: 'Is there Wi-Fi here?',
      titel_antwort: "It’s up.",
      text: 'The 5G case brings internet to construction sites, trade show stands and service calls. You’ll need mobile coverage on site or a connection such as Starlink.',
      cta_anfrage: 'Request a quote',
      cta_produkt: 'View the 5G case',
      preis: '{preis} excl. VAT',
    },
    frage: 'Is there Wi-Fi here?',
    antwort: "It’s up.",
    szene_start: {
      titel: 'At least the coffee’s on',
      text: 'It’s morning in the site office. The coffee’s ready. The fixed line still hasn’t gone in. Everyone asks your technician, “Is there Wi-Fi here?”',
    },
    szene_auf: {
      titel: 'One turn of the switch',
      schritte: [
        {
          titel: 'Open the lid',
          text: 'Your technician sets the red-handled case on the table and opens the lid and storage compartment.',
        },
        {
          titel: 'Turn the switch',
          text: 'He sets the selector. On mains, he also flips the mains switch. Green means the router’s powered.',
        },
        {
          titel: 'Connect',
          text: "Devices go online over Wi-Fi or Ethernet. All he says is, “It’s up.”",
        },
      ],
    },
    szene_laeuft: {
      titel: 'Plans up. Coffee still hot.',
      text: 'The plans load on the tablet. The camera’s online, too. Work resumes on the site office computer. Your technician takes a sip.',
    },
    orte: {
      titel: 'The question follows him',
      messe: {
        titel: 'The stand’s still in pieces',
        text: 'The stand wall’s still leaning against its crate. “Is there Wi-Fi here?” The page loads on the tablet. All your technician says is: “It’s up.”',
      },
      service: {
        titel: 'The laptop’s already open',
        text: "Someone in the plant room asks, “Is there Wi-Fi here?” Your technician connects his laptop to run diagnostics. “It’s up.”",
      },
      hinweis_messe: 'Check with the organiser in advance, as some trade shows ban private Wi-Fi or mobile hotspots.',
    },
    produkt: {
      titel: '5G Case Standard',
      text: 'The 5G case comes preconfigured. You choose both SIM cards. If the network goes down, the Teltonika RUTX50 automatically switches to the other SIM.',
      punkte: [
        {
          titel: 'Two SIM cards',
          text: '5G (SA/NSA) with 4G LTE fallback.',
        },
        {
          titel: 'Power options',
          text: 'Mains or 12 V vehicle power. Also supports 18 V tool batteries. Battery and adapter excluded.',
        },
        {
          titel: 'Ports and Wi-Fi',
          text: 'Five Gigabit Ethernet ports and dual-band Wi-Fi.',
        },
        {
          titel: 'Antenna in the lid',
          text: 'The Poynting panel antenna is fitted inside the lid.',
        },
        {
          titel: 'Remote management',
          text: 'Teltonika RMS included with a 10-year licence.',
        },
        {
          titel: 'PARAT case',
          text: 'The case is made in Waldkirchen.',
        },
      ],
      link_technik: 'View specifications',
      link_zubehoer: 'View accessories',
    },
    grenzen: {
      titel: 'Before you switch it on',
      text: 'You need mobile coverage on site for 5G or LTE. If there’s no mobile signal, you can connect a service such as Starlink via the WAN port. Operate the case in dry conditions only, between 0 and 35 °C. Keep the lid and storage compartment open during use.',
    },
    kauf: {
      titel: '5G Case Standard for your business',
      text: 'The preconfigured case costs {preis} excl. VAT.',
      link_beratung: 'Ask for advice',
    },
    feierabend: {
      titel: 'The mug stays behind',
      text: 'That evening, your technician shuts the case. He takes it by the red handle and drives to the next job.',
    },
    technik_seite: {
      titel: '5G Case Standard technical specifications',
      text: 'The Teltonika RUTX50 supports 5G (SA/NSA) and 4G LTE. If the network drops, the router automatically switches to the second SIM.',
      meta_titel: '5G Case Standard | Technical specifications',
      meta_beschreibung: 'Teltonika RUTX50 with 5G (SA/NSA) and 4G LTE. Dual SIM, five Gigabit Ethernet ports and dual-band Wi-Fi.',
    },
    zubehoer_seite: {
      titel: '5G Case Standard accessories',
      text: 'A 30 m Ethernet cable is included. The included Wi-Fi repeater needs a mains socket. The 18 V tool battery and adapter are separate.',
      meta_titel: '5G Case Standard | Accessories',
      meta_beschreibung: 'Includes a 30 m Ethernet cable and Wi-Fi repeater. The repeater needs a mains socket. The tool battery and adapter are separate.',
    },
    alt: {
      hero: 'At dawn, a technician carries the closed case by its red handle across the construction site.',
      frage: 'Three colleagues in the site office give the technician a questioning look. The closed case is on the table.',
      aufklappen: 'A hand rests on the open case’s rotary switch. The green light is on.',
      laeuft: 'In the bright site office, colleagues work at a tablet and computer. The technician drinks coffee beside the open case.',
      messe: 'A technician stands beside the open case at a trade show stand under construction.',
      service: 'A technician works on a laptop beside the open case in a plant room.',
      feierabend: 'In the evening light, a technician carries the closed case towards the van.',
    },
  },
  fr: {
    hero: {
      titel_frage: 'Il y a du Wi-Fi ici ?',
      titel_antwort: 'Ça tourne.',
      text: 'La valise 5G apporte Internet sur vos chantiers, sur vos stands et en intervention. Il faut du réseau mobile sur place ou un accès comme Starlink.',
      cta_anfrage: 'Demander un devis',
      cta_produkt: 'Voir la valise 5G',
      preis: '{preis} HT',
    },
    frage: 'Il y a du Wi-Fi ici ?',
    antwort: 'Ça tourne.',
    szene_start: {
      titel: 'Le café, lui, est prêt',
      text: 'Ce matin, le bungalow sent le café. La ligne fixe se fait attendre. Tous demandent à votre technicien « Il y a du Wi-Fi ici ? »',
    },
    szene_auf: {
      titel: 'Un tour de bouton',
      schritte: [
        {
          titel: 'Ouvrir la valise',
          text: 'Votre technicien pose la valise à poignée rouge sur la table et ouvre le couvercle et le rangement.',
        },
        {
          titel: 'Tourner le bouton',
          text: 'Il règle le sélecteur. Sur secteur, il actionne aussi l’interrupteur. Le voyant vert indique que le routeur est alimenté.',
        },
        {
          titel: 'Se connecter',
          text: 'Les appareils passent en ligne par Wi-Fi ou par câble. Il dit juste « Ça tourne. »',
        },
      ],
    },
    szene_laeuft: {
      titel: 'Le plan s’affiche. Le café fume encore.',
      text: 'Le plan s’affiche sur la tablette. La caméra est en ligne. Dans le bungalow, on reprend sur l’ordinateur. Votre technicien boit son café.',
    },
    orte: {
      titel: 'La question suit la valise',
      messe: {
        titel: 'La cloison est encore au sol',
        text: 'Le stand est en montage. « Il y a du Wi-Fi ici ? » La page s’affiche sur la tablette. Votre technicien dit juste : « Ça tourne. »',
      },
      service: {
        titel: 'Le portable est déjà ouvert',
        text: 'Dans le local technique, on demande « Il y a du Wi-Fi ici ? » Votre technicien connecte son portable pour le diagnostic. « Ça tourne. »',
      },
      hinweis_messe: 'Vérifiez le règlement à l’avance auprès de l’organisateur, car certains salons interdisent les points d’accès Wi-Fi ou mobiles privés.',
    },
    produkt: {
      titel: '5G Case Standard',
      text: 'La valise 5G est livrée préconfigurée. Vous choisissez vos deux cartes SIM. En cas de panne réseau, le Teltonika RUTX50 bascule automatiquement sur l’autre SIM.',
      punkte: [
        {
          titel: 'Deux cartes SIM',
          text: '5G (SA/NSA) avec basculement sur la 4G LTE.',
        },
        {
          titel: 'Alimentation',
          text: 'Secteur ou véhicule 12 V. Batterie d’outil 18 V possible. Batterie et adaptateur séparés.',
        },
        {
          titel: 'Ports et Wi-Fi',
          text: 'Cinq ports Gigabit Ethernet et Wi-Fi double bande.',
        },
        {
          titel: 'Antenne dans le couvercle',
          text: 'L’antenne panneau Poynting est intégrée au couvercle.',
        },
        {
          titel: 'Gestion à distance',
          text: 'Teltonika RMS est inclus avec une licence de 10 ans.',
        },
        {
          titel: 'Valise PARAT',
          text: 'La valise est fabriquée à Waldkirchen.',
        },
      ],
      link_technik: 'Voir les caractéristiques',
      link_zubehoer: 'Voir les accessoires',
    },
    grenzen: {
      titel: 'Conditions d’utilisation',
      text: 'La 5G et la 4G LTE nécessitent une couverture mobile sur place. Sans signal mobile, vous pouvez raccorder par exemple Starlink au port WAN. Utilisez la valise dans un endroit sec, entre 0 et 35 °C. Laissez le couvercle et le compartiment de rangement ouverts pendant l’utilisation.',
    },
    kauf: {
      titel: '5G Case Standard pour votre entreprise',
      text: 'La valise préconfigurée coûte {preis} HT.',
      link_beratung: 'Demander conseil',
    },
    feierabend: {
      titel: 'La tasse reste sur la table',
      text: 'Le soir, votre technicien referme la valise. Il l’emporte par la poignée rouge et reprend la route pour une autre intervention.',
    },
    technik_seite: {
      titel: 'Caractéristiques techniques du 5G Case Standard',
      text: 'Le Teltonika RUTX50 prend en charge la 5G (SA/NSA) et la 4G LTE. En cas de panne réseau, il passe automatiquement sur l’autre SIM.',
      meta_titel: '5G Case Standard | Caractéristiques techniques',
      meta_beschreibung: 'Teltonika RUTX50 avec 5G (SA/NSA) et 4G LTE. Deux cartes SIM, cinq ports Gigabit Ethernet et Wi-Fi double bande.',
    },
    zubehoer_seite: {
      titel: 'Accessoires du 5G Case Standard',
      text: 'Un câble réseau de 30 m est fourni. Le répéteur Wi-Fi fourni nécessite une prise. Batterie d’outil 18 V et adaptateur séparés.',
      meta_titel: '5G Case Standard | Accessoires',
      meta_beschreibung: 'Câble réseau de 30 m et répéteur Wi-Fi fournis. Le répéteur nécessite une prise. Batterie d’outil et adaptateur séparés.',
    },
    alt: {
      hero: 'À l’aube, un technicien traverse le chantier en portant la valise fermée par sa poignée rouge.',
      frage: 'Dans le bungalow de chantier, trois collègues regardent le technicien d’un air interrogateur. La valise fermée est sur la table.',
      aufklappen: 'Une main est posée sur le bouton rotatif de la valise ouverte. Le voyant vert est allumé.',
      laeuft: 'Dans le bungalow de chantier lumineux, des collègues travaillent sur une tablette et un ordinateur. Le technicien boit son café près de la valise ouverte.',
      messe: 'Un technicien se tient près de la valise ouverte sur un stand en cours de montage.',
      service: 'Dans un local technique, un technicien travaille sur son ordinateur portable à côté de la valise ouverte.',
      feierabend: 'Dans la lumière du soir, un technicien porte la valise fermée jusqu’à son utilitaire.',
    },
  },
  es: {
    hero: {
      titel_frage: '¿Hay wifi aquí?',
      titel_antwort: 'Ya va.',
      text: 'El maletín 5G lleva internet a sus obras, estands de feria y visitas técnicas. Necesita cobertura móvil en el lugar o una conexión como Starlink.',
      cta_anfrage: 'Solicitar presupuesto',
      cta_produkt: 'Ver el maletín 5G',
      preis: '{preis} sin IVA',
    },
    frage: '¿Hay wifi aquí?',
    antwort: 'Ya va.',
    szene_start: {
      titel: 'El café sí está listo',
      text: 'Por la mañana, en la caseta ya huele a café. La línea fija sigue pendiente. Todos le preguntan a su técnico «¿Hay wifi aquí?».',
    },
    szene_auf: {
      titel: 'Un giro al interruptor',
      schritte: [
        {
          titel: 'Abrir el maletín',
          text: 'Su técnico pone el maletín de asa roja en la mesa. Abre la tapa y el compartimento.',
        },
        {
          titel: 'Girar el interruptor',
          text: 'Ajusta el selector. Enchufado, acciona también el interruptor de red. La luz verde indica alimentación del router.',
        },
        {
          titel: 'Conectarse',
          text: 'Los equipos se conectan por wifi o cable. Él solo dice «Ya va».',
        },
      ],
    },
    szene_laeuft: {
      titel: 'El plano en pantalla. El café aún caliente.',
      text: 'El plano carga en la tableta. La cámara ya está en línea. En la caseta vuelven al ordenador. Su técnico da un sorbo al café.',
    },
    orte: {
      titel: 'La pregunta va con el maletín',
      messe: {
        titel: 'El estand sigue a medio montar',
        text: 'Un panel sigue apoyado en la caja de transporte. «¿Hay wifi aquí?». La página carga en la tableta. Su técnico solo dice: «Ya va».',
      },
      service: {
        titel: 'El portátil ya está abierto',
        text: 'En el cuarto técnico alguien pregunta «¿Hay wifi aquí?». Su técnico conecta el portátil para hacer el diagnóstico. «Ya va».',
      },
      hinweis_messe: 'Consulte las normas con la organización antes de la feria, ya que algunas prohíben los puntos de acceso wifi o móviles propios.',
    },
    produkt: {
      titel: '5G Case Standard',
      text: 'El maletín 5G viene preconfigurado. Usted elige las dos tarjetas SIM. Si falla la red, el Teltonika RUTX50 cambia automáticamente a la otra tarjeta.',
      punkte: [
        {
          titel: 'Dos tarjetas SIM',
          text: '5G (SA/NSA) con respaldo 4G LTE.',
        },
        {
          titel: 'Alimentación',
          text: 'Enchufe o toma de vehículo de 12 V. Admite batería de herramienta de 18 V. Batería y adaptador aparte.',
        },
        {
          titel: 'Puertos y wifi',
          text: 'Cinco puertos Gigabit Ethernet y wifi de doble banda.',
        },
        {
          titel: 'Antena en la tapa',
          text: 'La antena de panel Poynting va integrada en la tapa.',
        },
        {
          titel: 'Gestión remota',
          text: 'Incluye Teltonika RMS con licencia de 10 años.',
        },
        {
          titel: 'Maletín PARAT',
          text: 'El maletín se fabrica en Waldkirchen.',
        },
      ],
      link_technik: 'Consultar ficha técnica',
      link_zubehoer: 'Ver accesorios',
    },
    grenzen: {
      titel: 'Condiciones de uso',
      text: 'El 5G y el 4G LTE requieren cobertura móvil en el lugar. Si falta señal, puede conectar Starlink, por ejemplo, al puerto WAN. Use el maletín solo en seco y entre 0 y 35 °C. Mantenga abiertos la tapa y el compartimento durante el uso.',
    },
    kauf: {
      titel: '5G Case Standard para su empresa',
      text: 'El maletín preconfigurado cuesta {preis} sin IVA.',
      link_beratung: 'Solicitar asesoramiento',
    },
    feierabend: {
      titel: 'La taza se queda',
      text: 'Al atardecer, su técnico cierra el maletín. Lo coge por el asa roja y sale hacia el siguiente trabajo.',
    },
    technik_seite: {
      titel: 'Ficha técnica del 5G Case Standard',
      text: 'El Teltonika RUTX50 admite 5G (SA/NSA) y 4G LTE. Si falla la red, el router cambia automáticamente a la segunda SIM.',
      meta_titel: '5G Case Standard | Ficha técnica',
      meta_beschreibung: 'Teltonika RUTX50 con 5G (SA/NSA) y 4G LTE. Dos tarjetas SIM, cinco puertos Gigabit Ethernet y wifi de doble banda.',
    },
    zubehoer_seite: {
      titel: 'Accesorios del 5G Case Standard',
      text: 'Incluye cable de red de 30 m y repetidor wifi que requiere enchufe. Batería de herramienta de 18 V y adaptador aparte.',
      meta_titel: '5G Case Standard | Accesorios',
      meta_beschreibung: 'Incluye un cable de red de 30 m y un repetidor wifi. El repetidor necesita un enchufe. Batería de herramienta y adaptador aparte.',
    },
    alt: {
      hero: 'Al amanecer, un técnico cruza la obra con el maletín cerrado en la mano, sujeto por el asa roja.',
      frage: 'Tres compañeros miran al técnico con gesto de interrogación en la caseta de obra. El maletín cerrado está sobre la mesa.',
      aufklappen: 'Una mano está sobre el interruptor giratorio del maletín abierto. La luz verde está encendida.',
      laeuft: 'En la caseta bien iluminada, unos compañeros trabajan con una tableta y un ordenador. El técnico toma café junto al maletín abierto.',
      messe: 'Un técnico está junto al maletín abierto en un estand de feria en pleno montaje.',
      service: 'Un técnico trabaja con un portátil en un cuarto de instalaciones, junto al maletín abierto.',
      feierabend: 'Al atardecer, un técnico camina hacia la furgoneta con el maletín cerrado.',
    },
  },
  it: {
    hero: {
      titel_frage: 'Qui c’è il Wi-Fi?',
      titel_antwort: 'Va.',
      text: 'La valigetta 5G porta internet in cantiere, allo stand in fiera e durante gli interventi di assistenza. Sul posto serve copertura mobile o una connessione come Starlink.',
      cta_anfrage: 'Richieda un preventivo',
      cta_produkt: 'Scopra la valigetta 5G',
      preis: '{preis} IVA escl.',
    },
    frage: 'Qui c’è il Wi-Fi?',
    antwort: 'Va.',
    szene_start: {
      titel: 'Il caffè è già pronto',
      text: 'È mattina nell’ufficio di cantiere. Il caffè è pronto. La linea fissa deve ancora arrivare. Tutti chiedono al Suo tecnico «Qui c’è il Wi-Fi?».',
    },
    szene_auf: {
      titel: 'Un giro di interruttore',
      schritte: [
        {
          titel: 'Aprire la valigetta',
          text: 'Il Suo tecnico posa sul tavolo la valigetta dal manico rosso e apre coperchio e vano portaoggetti.',
        },
        {
          titel: 'Girare l’interruttore',
          text: 'Imposta il selettore. Con la presa accende anche l’interruttore generale. La spia verde indica che il router è alimentato.',
        },
        {
          titel: 'Collegarsi',
          text: 'I dispositivi vanno online via Wi-Fi o cavo. Lui dice solo «Va».',
        },
      ],
    },
    szene_laeuft: {
      titel: 'Il disegno si apre. Il caffè è ancora caldo.',
      text: 'Sul tablet si apre il disegno. Anche la telecamera è online. Al computer dell’ufficio di cantiere si torna al lavoro. Il tecnico beve il caffè.',
    },
    orte: {
      titel: 'La domanda segue la valigetta',
      messe: {
        titel: 'Lo stand è ancora da montare',
        text: 'Una parete è ancora appoggiata alla cassa. «Qui c’è il Wi-Fi?». La pagina si apre sul tablet. Il Suo tecnico dice solo: «Va».',
      },
      service: {
        titel: 'Il portatile è già aperto',
        text: 'Nel locale tecnico qualcuno chiede «Qui c’è il Wi-Fi?». Il Suo tecnico collega il portatile per la diagnosi. «Va».',
      },
      hinweis_messe: 'Verifichi in anticipo il regolamento con l’organizzatore, perché alcune fiere vietano gli hotspot Wi-Fi o mobili propri.',
    },
    produkt: {
      titel: '5G Case Standard',
      text: 'La valigetta 5G arriva preconfigurata. Può scegliere entrambe le SIM. In caso di guasto alla rete, il Teltonika RUTX50 passa automaticamente all’altra SIM.',
      punkte: [
        {
          titel: 'Due schede SIM',
          text: '5G (SA/NSA) con passaggio a 4G LTE.',
        },
        {
          titel: 'Alimentazione',
          text: 'Rete elettrica o presa auto 12 V. Anche batteria per utensili 18 V. Batteria e adattatore a parte.',
        },
        {
          titel: 'Porte e Wi-Fi',
          text: 'Cinque porte Gigabit Ethernet e Wi-Fi a doppia banda.',
        },
        {
          titel: 'Antenna nel coperchio',
          text: 'L’antenna a pannello Poynting è integrata nel coperchio.',
        },
        {
          titel: 'Gestione da remoto',
          text: 'Teltonika RMS incluso con licenza di 10 anni.',
        },
        {
          titel: 'Valigetta PARAT',
          text: 'La valigetta è prodotta a Waldkirchen.',
        },
      ],
      link_technik: 'Consulti i dati tecnici',
      link_zubehoer: 'Veda gli accessori',
    },
    grenzen: {
      titel: 'Condizioni di utilizzo',
      text: 'Per il 5G o il 4G LTE serve copertura mobile sul posto. Se manca il segnale, può collegare per esempio Starlink alla porta WAN. Usi la valigetta solo in condizioni asciutte, da 0 a 35 °C. Tenga aperti il coperchio e il vano portaoggetti durante l’uso.',
    },
    kauf: {
      titel: '5G Case Standard per la Sua azienda',
      text: 'La valigetta preconfigurata costa {preis} IVA escl.',
      link_beratung: 'Richieda una consulenza',
    },
    feierabend: {
      titel: 'La tazzina resta lì',
      text: 'La sera il Suo tecnico chiude la valigetta. La prende per il manico rosso e riparte per il prossimo intervento.',
    },
    technik_seite: {
      titel: 'Dati tecnici del 5G Case Standard',
      text: 'Il Teltonika RUTX50 supporta 5G (SA/NSA) e 4G LTE. In caso di guasto alla rete, il router passa automaticamente alla seconda SIM.',
      meta_titel: '5G Case Standard | Dati tecnici',
      meta_beschreibung: 'Teltonika RUTX50 con 5G (SA/NSA) e 4G LTE. Due SIM, cinque porte Gigabit Ethernet e Wi-Fi a doppia banda.',
    },
    zubehoer_seite: {
      titel: 'Accessori del 5G Case Standard',
      text: 'Cavo di rete da 30 m incluso. Il ripetitore Wi-Fi incluso richiede una presa. Batteria per utensili da 18 V e adattatore a parte.',
      meta_titel: '5G Case Standard | Accessori',
      meta_beschreibung: 'Cavo di rete da 30 m e ripetitore Wi-Fi inclusi. Il ripetitore richiede una presa. Batteria per utensili e adattatore a parte.',
    },
    alt: {
      hero: 'All’alba un tecnico attraversa il cantiere portando la valigetta chiusa per il manico rosso.',
      frage: 'Nell’ufficio di cantiere tre colleghi guardano il tecnico con aria interrogativa. La valigetta chiusa è sul tavolo.',
      aufklappen: 'Una mano è sull’interruttore rotativo della valigetta aperta. La spia verde è accesa.',
      laeuft: 'Nell’ufficio di cantiere luminoso, alcuni colleghi lavorano al tablet e al computer. Il tecnico beve il caffè accanto alla valigetta aperta.',
      messe: 'Un tecnico è accanto alla valigetta aperta in uno stand fieristico in allestimento.',
      service: 'In un locale tecnico, un tecnico lavora al portatile accanto alla valigetta aperta.',
      feierabend: 'Nella luce della sera, un tecnico porta la valigetta chiusa verso il furgone.',
    },
  },
};

/** Preis in der Schreibweise der Sprache. Bewusst ohne Intl: Server und Browser liefern sonst je nach ICU-Stand andere Leerzeichen. */
export function preisText(betrag: number, sprache: Language): string {
  const trenner = { de: '.', en: ',', fr: '\u00a0', es: '.', it: '.' }[sprache];
  const zahl = String(betrag).replace(/\B(?=(\d{3})+$)/g, trenner);
  return sprache === 'en' ? `€${zahl}` : `${zahl}\u00a0€`;
}

// Im Französischen darf vor ? und in « » nicht umbrochen werden.
function festeAbstaende(text: string): string {
  return text.replace(/ (?=[?!:;»])/g, '\u00a0').replace(/« /g, '«\u00a0');
}

function fertig<T>(wert: T, sprache: Language): T {
  if (typeof wert === 'string') {
    const text = wert.replace('{preis}', preisText(PRODUCTS.standard.priceNetto, sprache));
    return (sprache === 'fr' ? festeAbstaende(text) : text) as T;
  }
  if (Array.isArray(wert)) return wert.map((w) => fertig(w, sprache)) as T;
  return Object.fromEntries(Object.entries(wert as object).map(([k, v]) => [k, fertig(v, sprache)])) as T;
}

export const STORY: Record<Language, Story> = {
  de: fertig(ROH.de, 'de'),
  en: fertig(ROH.en, 'en'),
  fr: fertig(ROH.fr, 'fr'),
  es: fertig(ROH.es, 'es'),
  it: fertig(ROH.it, 'it'),
};
