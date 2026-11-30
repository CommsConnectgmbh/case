import { NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';
import { Resend } from 'resend';
import { clientIp, formularDrossel, pruefeZeit } from '@/lib/formular-drossel';
import { hubspotAufgabe } from '@/lib/hubspot-formular';

/**
 * Widerruf-Funktion (Art. 246a § 1 EGBGB / §§ 355, 357 BGB).
 *
 * Gesetzliche Kernpflicht: Der Verbraucher kann seinen Widerruf OHNE Login
 * elektronisch erklären und erhält UNVERZÜGLICH eine Eingangsbestätigung auf
 * einem dauerhaften Datenträger (E-Mail).
 *
 * Umsetzung:
 *  1. Widerruf wird als offene HubSpot-Aufgabe ohne Zuordnung festgehalten
 *     (dauerhafter interner Nachweis, Backoffice sieht ihn) und per Mail an
 *     WIDERRUF_NOTIFY gemeldet. Seit der Sicherheitswelle 6 wird nie mehr an
 *     einen bestehenden HubSpot-Kontakt geschrieben: das Formular ist nicht
 *     angemeldet, jeder kann jede Adresse eintragen.
 *  2. Eingangsbestätigung per E-Mail an den Verbraucher (Resend). Sie enthält
 *     nur feste Texte, die Vorgangsnummer und den Eingangszeitpunkt, keinen
 *     Wert aus dem Formular (kein Name, keine Bestellnummer, kein Datum), damit
 *     niemand über das Formular fremden Adressen eigenen Text schicken kann.
 *
 * Schutz gegen Missbrauch: Honeypot, Mindestzeit (_t), dauerhafte Drossel je
 * IP, je E-Mail-Adresse und gesamt in Supabase (lib/formular-drossel.ts; vorher
 * nur im Speicher einer Serverless-Instanz). Ist die Drossel nicht erreichbar,
 * wird nichts verarbeitet (503) und der Nutzer auf den formlosen Widerruf per
 * E-Mail verwiesen.
 *
 * Env-gegated: Fehlen HubSpot/Resend-Secrets, scheitert der Build NICHT und der
 * Endpoint antwortet trotzdem sauber (Nutzer wird im Zweifel auf den formlosen
 * E-Mail-Widerruf verwiesen). Beide Wege sind rechtlich gleichwertig.
 */

const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const text = (v: unknown, max = 2000) => String(v ?? '').trim().slice(0, max);

const FROM = process.env.WIDERRUF_FROM || 'Comms Connect GmbH <info@case-connect.de>';
const NOTIFY = process.env.WIDERRUF_NOTIFY || 'info@case-connect.de';

/** Vorgangsnummer: 8 Zeichen aus einem Alphabet ohne Verwechsler, kryptografisch zufällig. */
const REF_ZEICHEN = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function makeRef() {
  return Array.from(randomBytes(8), (b) => REF_ZEICHEN[b % REF_ZEICHEN.length]).join('');
}

/** Eingangszeitpunkt in deutscher Zeit, z. B. "30.11.2026, 14:05 Uhr". */
function eingangszeit(d: Date) {
  return (
    new Intl.DateTimeFormat('de-DE', {
      timeZone: 'Europe/Berlin',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(d) + ' Uhr'
  );
}

export async function POST(req: Request) {
  try {
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      return NextResponse.json({ error: 'Ungültige Anfrage.' }, { status: 400 });
    }

    // Honeypot
    if (body.company) return NextResponse.json({ ok: true, ref: makeRef() });

    if (pruefeZeit(body._t) !== 'ok') {
      return NextResponse.json({ error: 'Bitte einen Moment warten und erneut absenden.' }, { status: 400 });
    }

    const name = text(body.name, 200);
    const email = text(body.email, 254);
    if (name.length < 2) {
      return NextResponse.json({ error: 'Bitte geben Sie Ihren Namen an.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.' }, { status: 400 });
    }

    let drossel: string;
    try {
      drossel = await formularDrossel('case-widerruf', clientIp((n) => req.headers.get(n)), email);
    } catch {
      console.error('Widerruf: Drossel nicht erreichbar');
      return NextResponse.json(
        {
          error:
            'Der Widerruf über das Formular ist gerade nicht möglich. Bitte widerrufen Sie formlos per E-Mail an info@comms-connect.de.',
        },
        { status: 503 }
      );
    }
    if (drossel !== 'ok') {
      return NextResponse.json(
        {
          error:
            'Zu viele Anfragen. Bitte später erneut versuchen oder formlos per E-Mail an info@comms-connect.de widerrufen.',
        },
        { status: 429, headers: { 'Retry-After': '3600' } }
      );
    }

    const eingang = new Date();
    const data = {
      name,
      email,
      contractRef: text(body.contractRef, 200),
      contractDate: text(body.contractDate, 100),
      reason: text(body.reason),
      ref: makeRef(),
      zeit: eingangszeit(eingang),
    };
    const intern = [
      `WIDERRUF eingegangen (Vorgang ${data.ref}, ${data.zeit})`,
      ``,
      `Name: ${data.name}`,
      `E-Mail: ${data.email}`,
      `Bestell-/Kundennummer: ${data.contractRef || '—'}`,
      `Datum Vertragsschluss: ${data.contractDate || '—'}`,
      `Grund (freiwillig): ${data.reason || '—'}`,
      ``,
      `Angaben aus dem öffentlichen Formular, ungeprüft.`,
    ].join('\n');

    // 1) Dauerhafter interner Nachweis, BEVOR der Verbraucher eine Bestaetigung bekommt:
    //    HubSpot-Aufgabe und interne Mail. Gelingt keiner der beiden Wege, wird nichts
    //    bestaetigt (503 mit Verweis auf den formlosen E-Mail-Widerruf), damit kein Widerruf
    //    "bestaetigt" und trotzdem verloren ist.
    let inHubspot = false;
    const hubspotToken = process.env.HUBSPOT_API_TOKEN;
    if (hubspotToken) {
      try {
        await hubspotAufgabe(hubspotToken, `Widerruf ${data.ref} (case-connect.de)`, intern);
        inHubspot = true;
      } catch (err) {
        console.error('Widerruf HubSpot record failed:', err instanceof Error ? err.message : 'unbekannt');
      }
    }
    const resendKey = process.env.RESEND_API_KEY;
    const resend = resendKey ? new Resend(resendKey) : null;
    let intern_gemeldet = false;
    if (resend) {
      try {
        const r = await resend.emails.send({
          from: FROM,
          to: NOTIFY,
          subject: `Neuer Widerruf ${data.ref} – case-connect.de${inHubspot ? '' : ' (HubSpot-Aufgabe FEHLGESCHLAGEN)'}`,
          text: intern,
        });
        intern_gemeldet = !r?.error;
        if (r?.error) console.error('Widerruf notify mail rejected by Resend');
      } catch (err) {
        console.error('Widerruf notify mail failed:', err instanceof Error ? err.message : 'unbekannt');
      }
    }
    if (!inHubspot && !intern_gemeldet) {
      return NextResponse.json(
        {
          error:
            'Ihr Widerruf konnte gerade nicht erfasst werden. Bitte widerrufen Sie formlos per E-Mail an info@comms-connect.de.',
        },
        { status: 503 }
      );
    }

    // 2) Eingangsbestätigung auf dauerhaftem Datenträger an den Verbraucher.
    //    Nur feste Texte, Vorgangsnummer und Eingangszeitpunkt.
    let bestaetigt = false;
    if (resend) {
      const bestaetigung = [
        `Guten Tag,`,
        ``,
        `wir bestätigen den Eingang Ihres Widerrufs.`,
        ``,
        `Vorgangsnummer: ${data.ref}`,
        `Eingegangen am: ${data.zeit}`,
        ``,
        `Ihr Widerruf gilt damit als fristgerecht erklärt. Bereits geleistete Zahlungen`,
        `erstatten wir unverzüglich, spätestens binnen 14 Tagen, über das ursprünglich`,
        `genutzte Zahlungsmittel.`,
        ``,
        `Diese E-Mail ist Ihre Eingangsbestätigung auf einem dauerhaften Datenträger.`,
        `Falls Sie keinen Widerruf erklärt haben, können Sie diese E-Mail ignorieren.`,
        ``,
        `Comms Connect GmbH`,
        `Tal 30, 80331 München`,
      ].join('\n');
      try {
        const an = await resend.emails.send({
          from: FROM,
          to: data.email,
          subject: `Eingangsbestätigung Ihres Widerrufs (${data.ref}) – 5G Case`,
          text: bestaetigung,
        });
        bestaetigt = !an?.error;
        if (an?.error) console.error('Widerruf confirmation mail rejected by Resend');
      } catch (err) {
        console.error('Widerruf confirmation mail failed:', err instanceof Error ? err.message : 'unbekannt');
      }
    }

    // Erfasst ist der Widerruf; scheiterte nur die Bestaetigung, sieht der Nutzer die
    // Vorgangsnummer und den Hinweis auf den formlosen E-Mail-Weg (mailFailed).
    return NextResponse.json({ ok: true, ref: data.ref, mailFailed: !bestaetigt });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unbekannter Fehler';
    console.error('Widerruf error:', msg);
    return NextResponse.json({ error: 'Verarbeitung fehlgeschlagen. Bitte widerrufen Sie alternativ per E-Mail an info@comms-connect.de.' }, { status: 500 });
  }
}
