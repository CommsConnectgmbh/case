export type Language = 'de' | 'en' | 'fr' | 'es' | 'it';

export interface Translations {
  nav: {
    links: {
      produkte: string;
      features: string;
      anwendungen: string;
      kontakt: string;
    };
    buyButton: string;
  };
  shop: {
    addonsTitle: string;
  };
  batteryCompat: {
    headline: string;
    subline: string;
    note: string;
    ctaButton: string;
  };
  techSpecs: {
    headline: string;
  };
  remoteManagement: {
    headline: string;
    subline: string;
    features: {
      title: string;
      description: string;
    }[];
  };
  connectivity: {
    headline: string;
    subline: string;
    features: {
      title: string;
      text: string;
    }[];
  };
  footer: {
    sections: {
      produkte: string;
      rechtliches: string;
      kontakt: string;
    };
    legalLinks: {
      impressum: string;
      datenschutz: string;
      agb: string;
      widerruf: string;
      widerrufFunktion: string;
      versand: string;
      barrierefreiheit: string;
      cookieEinstellungen: string;
    };
    copyright: string;
    trademark: string;
  };
  cart: {
    cartTitle: string;
    checkout: string;
    empty: string;
    addToCart: string;
    remove: string;
    close: string;
    less: string;
    more: string;
  };
  contact: {
    headline: string;
    subline: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    send: string;
    success: string;
    error: string;
  };
}

export const translations: Record<Language, Translations> = {
  // ─── GERMAN (DEFAULT) ─────────────────────────────────────────────
  de: {
    nav: {
      links: {
        produkte: 'Produkte',
        features: 'Features',
        anwendungen: 'Anwendungen',
        kontakt: 'Kontakt',
      },
      buyButton: 'Kaufen',
    },
    shop: {
      addonsTitle: 'Zubehör & Adapter',
    },
    batteryCompat: {
      headline: 'Ihre Werkzeuge. Ihre Akkus.',
      subline: 'Kompatibel mit 18-V-Akkus von 10 Marken. Sie brauchen den passenden Adapter.',
      note: 'Adapter separat erforderlich – Akku nicht im Lieferumfang',
      ctaButton: 'Adapter jetzt dazubuchen',
    },
    techSpecs: {
      headline: 'Technische Daten',
    },
    remoteManagement: {
      headline: 'Volle Kontrolle. Von überall.',
      subline:
        'Verwalten Sie alle Geräte zentral über das Cloud-Dashboard – Firmware-Updates, Konfiguration und Monitoring in Echtzeit.',
      features: [
        {
          title: 'Cloud-Dashboard',
          description:
            'Alle Geräte auf einen Blick – Status, Standort und Auslastung in Echtzeit überwachen.',
        },
        {
          title: 'Firmware Over-the-Air',
          description:
            'Updates und Patches zentral und automatisch auf alle Geräte ausrollen.',
        },
        {
          title: 'Multi-Standort-Management',
          description:
            'Geräte an verschiedenen Einsatzorten gruppieren und individuell konfigurieren.',
        },
        {
          title: 'Alarmierung & Reporting',
          description:
            'Automatische Benachrichtigungen bei Störungen und detaillierte Nutzungsberichte.',
        },
      ],
    },
    connectivity: {
      headline: 'Mehrere Wege ins Netz.',
      subline:
        '5G (SA und NSA) mit Rückfall auf 4G LTE. Dual-SIM mit automatischem Failover. Über den WAN-Port lässt sich ein Festnetz- oder Satelliten-Uplink anschließen.',
      features: [
        {
          title: '5G und LTE',
          text: '5G (SA und NSA) mit Rückfall auf 4G LTE. Dual-SIM, SIM-Karten frei wählbar.',
        },
        {
          title: 'Dual-SIM-Failover',
          text: 'Fällt ein Netz aus, wechselt der Router automatisch auf die zweite SIM. Kein manuelles Umschalten.',
        },
        {
          title: 'Starlink-kompatibel',
          text: 'Für Standorte ohne Mobilfunkempfang am Aufstellort: Starlink über den WAN-Port anschließen.',
        },
        {
          title: 'Anschlüsse vor Ort',
          text: '5 × Gigabit-Ethernet und Dual-Band-WLAN für die Geräte am Einsatzort.',
        },
      ],
    },
    footer: {
      sections: {
        produkte: 'Produkte',
        rechtliches: 'Rechtliches',
        kontakt: 'Kontakt',
      },
      legalLinks: {
        impressum: 'Impressum',
        datenschutz: 'Datenschutz',
        agb: 'AGB',
        widerruf: 'Widerrufsbelehrung',
        widerrufFunktion: 'Widerruf',
        versand: 'Versand & Zahlung',
        barrierefreiheit: 'Barrierefreiheit',
        cookieEinstellungen: 'Cookie-Einstellungen',
      },
      copyright: '© 2026 Comms Connect GmbH. Alle Rechte vorbehalten.',
      trademark: 'Case Connect ist eine Marke der Comms Connect GmbH.',
    },
    cart: {
      cartTitle: 'Warenkorb',
      checkout: 'Zur Kasse',
      empty: 'Ihr Warenkorb ist leer',
      addToCart: 'In den Warenkorb',
      remove: 'Entfernen',
      close: 'Schließen',
      less: 'Menge verringern',
      more: 'Menge erhöhen',
    },
    contact: {
      headline: 'Anfrage senden',
      subline: 'Sie haben Fragen oder wünschen eine individuelle Beratung? Schreiben Sie uns.',
      name: 'Name *',
      email: 'E-Mail *',
      phone: 'Telefon (optional)',
      message: 'Ihre Nachricht *',
      send: 'Nachricht senden',
      success: 'Vielen Dank! Wir melden uns in Kürze bei Ihnen.',
      error: 'Fehler beim Senden. Bitte versuchen Sie es erneut.',
    },
  },

  // ─── ENGLISH ───────────────────────────────────────────────────────
  en: {
    nav: {
      links: {
        produkte: 'Products',
        features: 'Features',
        anwendungen: 'Use Cases',
        kontakt: 'Contact',
      },
      buyButton: 'Buy',
    },
    shop: {
      addonsTitle: 'Accessories & Adapters',
    },
    batteryCompat: {
      headline: 'Your tools. Your batteries.',
      subline: 'Works with 18 V batteries from 10 brands. You’ll need the right adapter.',
      note: 'Adapter required separately – battery not included',
      ctaButton: 'Add adapter now',
    },
    techSpecs: {
      headline: 'Technical Specifications',
    },
    remoteManagement: {
      headline: 'Full control. From anywhere.',
      subline:
        'Manage all devices centrally via the cloud dashboard – firmware updates, configuration and real-time monitoring.',
      features: [
        {
          title: 'Cloud Dashboard',
          description:
            'All devices at a glance – monitor status, location and utilisation in real time.',
        },
        {
          title: 'Firmware Over-the-Air',
          description:
            'Roll out updates and patches centrally and automatically to all devices.',
        },
        {
          title: 'Multi-Site Management',
          description:
            'Group devices at different locations and configure them individually.',
        },
        {
          title: 'Alerts & Reporting',
          description:
            'Automatic notifications for outages and detailed usage reports.',
        },
      ],
    },
    connectivity: {
      headline: 'More than one way online.',
      subline:
        '5G (SA and NSA) with fallback to 4G LTE. Dual-SIM with automatic failover. A fixed-line or satellite uplink can be connected via the WAN port.',
      features: [
        {
          title: '5G and LTE',
          text: '5G (SA and NSA) with fallback to 4G LTE. Dual-SIM, SIM cards of your choice.',
        },
        {
          title: 'Dual-SIM failover',
          text: 'If one network fails, the router switches to the second SIM automatically. No manual switching.',
        },
        {
          title: 'Starlink-compatible',
          text: 'For sites without cellular reception at the location: connect Starlink via the WAN port.',
        },
        {
          title: 'Connections on site',
          text: '5 × Gigabit Ethernet and dual-band Wi-Fi for the devices at the site.',
        },
      ],
    },
    footer: {
      sections: {
        produkte: 'Products',
        rechtliches: 'Legal',
        kontakt: 'Contact',
      },
      legalLinks: {
        impressum: 'Imprint',
        datenschutz: 'Privacy Policy',
        agb: 'Terms & Conditions',
        widerruf: 'Cancellation Policy',
        widerrufFunktion: 'Cancel Contract',
        versand: 'Shipping & Payment',
        barrierefreiheit: 'Accessibility',
        cookieEinstellungen: 'Cookie Settings',
      },
      copyright: '© 2026 Comms Connect GmbH. All rights reserved.',
      trademark: 'Case Connect is a brand of Comms Connect GmbH.',
    },
    cart: {
      cartTitle: 'Cart',
      checkout: 'Checkout',
      empty: 'Your cart is empty',
      addToCart: 'Add to cart',
      remove: 'Remove',
      close: 'Close',
      less: 'Decrease quantity',
      more: 'Increase quantity',
    },
    contact: {
      headline: 'Send Inquiry',
      subline: 'Have questions or need personalized advice? Get in touch with us.',
      name: 'Name *',
      email: 'Email *',
      phone: 'Phone (optional)',
      message: 'Your message *',
      send: 'Send message',
      success: 'Thank you! We will get back to you shortly.',
      error: 'Error sending message. Please try again.',
    },
  },

  // ─── FRENCH ────────────────────────────────────────────────────────
  fr: {
    nav: {
      links: {
        produkte: 'Produits',
        features: 'Fonctionnalités',
        anwendungen: 'Applications',
        kontakt: 'Contact',
      },
      buyButton: 'Acheter',
    },
    shop: {
      addonsTitle: 'Accessoires & Adaptateurs',
    },
    batteryCompat: {
      headline: 'Vos outils. Vos batteries.',
      subline: 'Compatible avec les batteries 18 V de 10 marques. Il faut l’adaptateur adapté à votre batterie.',
      note: 'Adaptateur vendu séparément – batterie non incluse',
      ctaButton: 'Ajouter un adaptateur',
    },
    techSpecs: {
      headline: 'Caractéristiques techniques',
    },
    remoteManagement: {
      headline: "Contrôle total. Depuis n'importe où.",
      subline:
        'Gérez tous les appareils de manière centralisée via le tableau de bord cloud – mises à jour firmware, configuration et monitoring en temps réel.',
      features: [
        {
          title: 'Tableau de bord cloud',
          description:
            "Tous les appareils en un coup d'œil – surveillez l'état, la localisation et l'utilisation en temps réel.",
        },
        {
          title: 'Firmware Over-the-Air',
          description:
            'Déployez les mises à jour et correctifs de manière centralisée et automatique sur tous les appareils.',
        },
        {
          title: 'Gestion multi-sites',
          description:
            'Regroupez les appareils sur différents sites et configurez-les individuellement.',
        },
        {
          title: 'Alertes & Rapports',
          description:
            "Notifications automatiques en cas de panne et rapports d'utilisation détaillés.",
        },
      ],
    },
    connectivity: {
      headline: 'Plusieurs chemins vers le réseau.',
      subline:
        '5G (SA et NSA) avec repli sur la 4G LTE. Double SIM avec bascule automatique. Un lien fixe ou satellite peut être raccordé au port WAN.',
      features: [
        {
          title: '5G et LTE',
          text: '5G (SA et NSA) avec repli sur la 4G LTE. Double SIM, cartes SIM au choix.',
        },
        {
          title: 'Bascule double SIM',
          text: 'Si un réseau tombe, le routeur passe automatiquement sur la seconde SIM. Aucune manipulation.',
        },
        {
          title: 'Compatible Starlink',
          text: 'Pour les sites sans réception cellulaire sur place : raccorder Starlink au port WAN.',
        },
        {
          title: 'Connexions sur site',
          text: '5 × Gigabit Ethernet et Wi-Fi bibande pour les appareils sur place.',
        },
      ],
    },
    footer: {
      sections: {
        produkte: 'Produits',
        rechtliches: 'Mentions légales',
        kontakt: 'Contact',
      },
      legalLinks: {
        impressum: 'Mentions légales',
        datenschutz: 'Politique de confidentialité',
        agb: 'Conditions générales',
        widerruf: 'Droit de rétractation',
        widerrufFunktion: 'Rétractation',
        versand: 'Livraison & Paiement',
        barrierefreiheit: 'Accessibilité',
        cookieEinstellungen: 'Paramètres des cookies',
      },
      copyright: '© 2026 Comms Connect GmbH. Tous droits réservés.',
      trademark: 'Case Connect est une marque de Comms Connect GmbH.',
    },
    cart: {
      cartTitle: 'Panier',
      checkout: 'Passer à la caisse',
      empty: 'Votre panier est vide',
      addToCart: 'Ajouter au panier',
      remove: 'Supprimer',
      close: 'Fermer',
      less: 'Réduire la quantité',
      more: 'Augmenter la quantité',
    },
    contact: {
      headline: 'Envoyer une demande',
      subline: 'Vous avez des questions ou souhaitez un conseil personnalisé ? Contactez-nous.',
      name: 'Nom *',
      email: 'E-mail *',
      phone: 'Téléphone (facultatif)',
      message: 'Votre message *',
      send: 'Envoyer le message',
      success: 'Merci ! Nous vous recontacterons sous peu.',
      error: "Erreur lors de l'envoi. Veuillez réessayer.",
    },
  },

  // ─── SPANISH ───────────────────────────────────────────────────────
  es: {
    nav: {
      links: {
        produkte: 'Productos',
        features: 'Características',
        anwendungen: 'Aplicaciones',
        kontakt: 'Contacto',
      },
      buyButton: 'Comprar',
    },
    shop: {
      addonsTitle: 'Accesorios y adaptadores',
    },
    batteryCompat: {
      headline: 'Sus herramientas. Sus baterías.',
      subline: 'Compatible con baterías de 18 V de 10 marcas. Necesita el adaptador correspondiente.',
      note: 'Adaptador necesario por separado – batería no incluida',
      ctaButton: 'Añadir adaptador ahora',
    },
    techSpecs: {
      headline: 'Especificaciones técnicas',
    },
    remoteManagement: {
      headline: 'Control total. Desde cualquier lugar.',
      subline:
        'Gestione todos los dispositivos de forma centralizada a través del panel en la nube – actualizaciones de firmware, configuración y monitoreo en tiempo real.',
      features: [
        {
          title: 'Panel en la nube',
          description:
            'Todos los dispositivos de un vistazo – supervise estado, ubicación y utilización en tiempo real.',
        },
        {
          title: 'Firmware Over-the-Air',
          description:
            'Despliegue actualizaciones y parches de forma centralizada y automática en todos los dispositivos.',
        },
        {
          title: 'Gestión multi-sitio',
          description:
            'Agrupe dispositivos en diferentes ubicaciones y configúrelos individualmente.',
        },
        {
          title: 'Alertas e informes',
          description:
            'Notificaciones automáticas ante fallos e informes detallados de uso.',
        },
      ],
    },
    connectivity: {
      headline: 'Más de una vía a la red.',
      subline:
        '5G (SA y NSA) con retorno a 4G LTE. SIM doble con conmutación automática. Por el puerto WAN puede conectarse un enlace fijo o por satélite.',
      features: [
        {
          title: '5G y LTE',
          text: '5G (SA y NSA) con retorno a 4G LTE. SIM doble, tarjetas SIM a elección.',
        },
        {
          title: 'Conmutación doble SIM',
          text: 'Si una red falla, el router cambia automáticamente a la segunda SIM. Sin conmutación manual.',
        },
        {
          title: 'Compatible con Starlink',
          text: 'Para ubicaciones sin cobertura móvil en el emplazamiento: conectar Starlink al puerto WAN.',
        },
        {
          title: 'Conexiones in situ',
          text: '5 × Gigabit Ethernet y wifi de doble banda para los equipos del lugar.',
        },
      ],
    },
    footer: {
      sections: {
        produkte: 'Productos',
        rechtliches: 'Legal',
        kontakt: 'Contacto',
      },
      legalLinks: {
        impressum: 'Aviso legal',
        datenschutz: 'Política de privacidad',
        agb: 'Condiciones generales',
        widerruf: 'Derecho de desistimiento',
        widerrufFunktion: 'Desistimiento',
        versand: 'Envío y pago',
        barrierefreiheit: 'Accesibilidad',
        cookieEinstellungen: 'Configuración de cookies',
      },
      copyright: '© 2026 Comms Connect GmbH. Todos los derechos reservados.',
      trademark: 'Case Connect es una marca de Comms Connect GmbH.',
    },
    cart: {
      cartTitle: 'Carrito',
      checkout: 'Finalizar compra',
      empty: 'Su carrito está vacío',
      addToCart: 'Añadir al carrito',
      remove: 'Eliminar',
      close: 'Cerrar',
      less: 'Reducir cantidad',
      more: 'Aumentar cantidad',
    },
    contact: {
      headline: 'Enviar consulta',
      subline: '¿Tiene preguntas o desea asesoramiento personalizado? Escríbanos.',
      name: 'Nombre *',
      email: 'Correo electrónico *',
      phone: 'Teléfono (opcional)',
      message: 'Su mensaje *',
      send: 'Enviar mensaje',
      success: '¡Gracias! Nos pondremos en contacto con usted en breve.',
      error: 'Error al enviar. Por favor, inténtelo de nuevo.',
    },
  },

  // ─── ITALIAN ───────────────────────────────────────────────────────
  it: {
    nav: {
      links: {
        produkte: 'Prodotti',
        features: 'Funzionalità',
        anwendungen: 'Applicazioni',
        kontakt: 'Contatto',
      },
      buyButton: 'Acquista',
    },
    shop: {
      addonsTitle: 'Accessori e adattatori',
    },
    batteryCompat: {
      headline: 'I vostri attrezzi. Le vostre batterie.',
      subline: 'Compatibile con batterie da 18 V di 10 marche. Serve l’adattatore adatto alla batteria.',
      note: 'Adattatore venduto separatamente – batteria non inclusa',
      ctaButton: 'Aggiungi adattatore ora',
    },
    techSpecs: {
      headline: 'Dati tecnici',
    },
    remoteManagement: {
      headline: 'Controllo totale. Da qualsiasi luogo.',
      subline:
        'Gestite tutti i dispositivi centralmente tramite la dashboard cloud – aggiornamenti firmware, configurazione e monitoraggio in tempo reale.',
      features: [
        {
          title: 'Dashboard cloud',
          description:
            "Tutti i dispositivi a colpo d'occhio – monitorate stato, posizione e utilizzo in tempo reale.",
        },
        {
          title: 'Firmware Over-the-Air',
          description:
            'Distribuite aggiornamenti e patch in modo centralizzato e automatico su tutti i dispositivi.',
        },
        {
          title: 'Gestione multi-sito',
          description:
            'Raggruppate i dispositivi in diverse sedi e configurateli singolarmente.',
        },
        {
          title: 'Avvisi e report',
          description:
            "Notifiche automatiche in caso di guasto e report dettagliati sull'utilizzo.",
        },
      ],
    },
    connectivity: {
      headline: 'Più di una strada verso la rete.',
      subline:
        '5G (SA e NSA) con ritorno a 4G LTE. Doppia SIM con failover automatico. Tramite la porta WAN è possibile collegare un uplink fisso o satellitare.',
      features: [
        {
          title: '5G e LTE',
          text: '5G (SA e NSA) con ritorno a 4G LTE. Doppia SIM, schede SIM a scelta.',
        },
        {
          title: 'Failover doppia SIM',
          text: 'Se una rete cade, il router passa automaticamente alla seconda SIM. Nessun intervento manuale.',
        },
        {
          title: 'Compatibile Starlink',
          text: 'Per siti senza copertura cellulare in loco: collegare Starlink alla porta WAN.',
        },
        {
          title: 'Collegamenti in loco',
          text: '5 × Gigabit Ethernet e Wi-Fi dual band per i dispositivi sul posto.',
        },
      ],
    },
    footer: {
      sections: {
        produkte: 'Prodotti',
        rechtliches: 'Note legali',
        kontakt: 'Contatto',
      },
      legalLinks: {
        impressum: 'Informazioni legali',
        datenschutz: 'Informativa sulla privacy',
        agb: 'Condizioni generali',
        widerruf: 'Diritto di recesso',
        widerrufFunktion: 'Recesso',
        versand: 'Spedizione e pagamento',
        barrierefreiheit: 'Accessibilità',
        cookieEinstellungen: 'Impostazioni cookie',
      },
      copyright: '© 2026 Comms Connect GmbH. Tutti i diritti riservati.',
      trademark: 'Case Connect è un marchio di Comms Connect GmbH.',
    },
    cart: {
      cartTitle: 'Carrello',
      checkout: 'Vai alla cassa',
      empty: 'Il carrello è vuoto',
      addToCart: 'Aggiungi al carrello',
      remove: 'Rimuovi',
      close: 'Chiudi',
      less: 'Riduci quantità',
      more: 'Aumenta quantità',
    },
    contact: {
      headline: 'Invia richiesta',
      subline: 'Avete domande o desiderate una consulenza personalizzata? Scriveteci.',
      name: 'Nome *',
      email: 'E-mail *',
      phone: 'Telefono (facoltativo)',
      message: 'Il vostro messaggio *',
      send: 'Invia messaggio',
      success: 'Grazie! Vi ricontatteremo a breve.',
      error: "Errore nell'invio. Si prega di riprovare.",
    },
  },
};
