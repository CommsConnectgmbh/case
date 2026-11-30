// HubSpot-Ablage fuer die oeffentlichen Formulare (Sicherheitswelle 6, 30.11.2026).
//
// Die Formulare sind nicht angemeldet: jeder kann jede E-Mail-Adresse
// eintragen. Deshalb schreibt kein Formular mehr in einen BESTEHENDEN
// Kontakt (vorher: Suche per E-Mail und Notiz an den gefundenen Kontakt).
// Stattdessen:
//  - neue Adresse: neuer Kontakt (wie bisher), optional mit Notiz an genau
//    diesem neuen Kontakt;
//  - bekannte Adresse oder jeder andere Fehler beim Anlegen: eine offene
//    HubSpot-Aufgabe OHNE Zuordnung, die im Aufgabenbereich erscheint und von
//    Hand geprueft und zugeordnet wird.
// Freitext wird HTML-maskiert, weil Notiz- und Aufgabentexte in HubSpot als
// HTML angezeigt werden.

const HUBSPOT = 'https://api.hubapi.com';

export const htmlText = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
    .replaceAll('\n', '<br>');

type Fetch = typeof fetch;

function kopf(token: string) {
  return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
}

/** Offene Aufgabe ohne Zuordnung. Wirft, wenn HubSpot sie nicht annimmt. */
export async function hubspotAufgabe(token: string, titel: string, text: string, f: Fetch = fetch) {
  const res = await f(`${HUBSPOT}/crm/v3/objects/tasks`, {
    method: 'POST',
    headers: kopf(token),
    body: JSON.stringify({
      properties: {
        hs_timestamp: new Date().toISOString(),
        hs_task_subject: titel.slice(0, 250),
        hs_task_body: htmlText(text),
        hs_task_status: 'NOT_STARTED',
        hs_task_priority: 'HIGH',
        hs_task_type: 'TODO',
      },
    }),
  });
  if (!res.ok) throw new Error(`HubSpot-Aufgabe abgelehnt: ${res.status}`);
}

/**
 * Neuen Kontakt anlegen. Nimmt HubSpot ihn nicht an (bekannte Adresse = 409
 * oder andere Fehler), entsteht stattdessen eine Aufgabe ohne Zuordnung.
 * Ergebnis: 'kontakt' (neu angelegt) oder 'aufgabe'.
 */
export async function hubspotEingang(
  token: string,
  d: {
    kontakt: Record<string, string>;
    /** Notiz an den NEU angelegten Kontakt (optional). */
    notiz?: string;
    aufgabeTitel: string;
    aufgabeText: string;
  },
  f: Fetch = fetch
): Promise<'kontakt' | 'aufgabe'> {
  const res = await f(`${HUBSPOT}/crm/v3/objects/contacts`, {
    method: 'POST',
    headers: kopf(token),
    body: JSON.stringify({ properties: d.kontakt }),
  });
  if (!res.ok) {
    console.error('HubSpot: Kontakt nicht angelegt', res.status);
    await hubspotAufgabe(
      token,
      res.status === 409 ? `${d.aufgabeTitel} (bekannte Adresse, ungeprüft)` : d.aufgabeTitel,
      `${res.status === 409 ? 'Die E-Mail-Adresse ist schon als Kontakt vorhanden. Das Formular ist nicht angemeldet, die Angaben sind ungeprüft; deshalb wurde nichts an den bestehenden Kontakt gehängt.\n\n' : ''}${d.aufgabeText}`,
      f
    );
    return 'aufgabe';
  }
  const neu = (await res.json().catch(() => null)) as { id?: string } | null;
  if (d.notiz && neu?.id) {
    await f(`${HUBSPOT}/crm/v3/objects/notes`, {
      method: 'POST',
      headers: kopf(token),
      body: JSON.stringify({
        properties: { hs_timestamp: new Date().toISOString(), hs_note_body: htmlText(d.notiz) },
        associations: [
          { to: { id: neu.id }, types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }] },
        ],
      }),
    });
  }
  return 'kontakt';
}
