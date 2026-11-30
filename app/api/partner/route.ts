import { NextResponse } from 'next/server';
import { meldeServerCta } from '@/lib/analytics/server-cta';
import { clientIp, formularDrossel, pruefeZeit } from '@/lib/formular-drossel';
import { hubspotEingang } from '@/lib/hubspot-formular';

// Partnerprogramm-Anmeldung case-connect.de/partner.
// Schutz (Sicherheitswelle 6, 30.11.2026): Honeypot, Mindestzeit (_t),
// dauerhafte Drossel in Supabase (lib/formular-drossel.ts), fail-closed (503).
// HubSpot: neuer Kontakt mit Notiz NUR an diesem neuen Kontakt; bekannte
// Adresse = Aufgabe ohne Zuordnung (lib/hubspot-formular.ts).

const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const text = (v: unknown, max = 2000) => String(v ?? '').trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Ungültige Anfrage.' }, { status: 400 });
  }

  // Honeypot: real users never fill the hidden "website" field.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  if (pruefeZeit(body._t) !== 'ok') {
    return NextResponse.json({ error: 'Bitte einen Moment warten und erneut absenden.' }, { status: 400 });
  }

  const name = text(body.name, 200);
  const firma = text(body.firma, 200);
  const email = text(body.email, 254);
  const phone = text(body.phone, 100);
  const partnertyp = text(body.partnertyp, 200);
  const branche = text(body.branche);

  if (!name || !firma || !email) {
    return NextResponse.json({ error: 'Pflichtfelder fehlen.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Ungültige E-Mail-Adresse.' }, { status: 400 });
  }

  let drossel: string;
  try {
    drossel = await formularDrossel('case-partner', clientIp((n) => req.headers.get(n)), email);
  } catch {
    console.error('Partner: Drossel nicht erreichbar');
    return NextResponse.json(
      { error: 'Gerade nicht verfügbar. Bitte schreiben Sie an info@case-connect.de.' },
      { status: 503 }
    );
  }
  if (drossel !== 'ok') {
    return NextResponse.json(
      { error: 'Zu viele Anfragen. Bitte später erneut versuchen.' },
      { status: 429, headers: { 'Retry-After': '3600' } }
    );
  }

  const token = process.env.HUBSPOT_API_TOKEN;
  if (token) {
    const angaben =
      `Firma: ${firma}\n` +
      `Partnertyp: ${partnertyp || '—'}\n` +
      `Branche/Zielkunden: ${branche || '—'}\n` +
      `Telefon: ${phone || '—'}`;
    try {
      const [firstname, ...rest] = name.split(' ');
      await hubspotEingang(token, {
        kontakt: {
          firstname,
          lastname: rest.join(' ') || '',
          email,
          phone,
          company: firma,
          hs_lead_status: 'NEW',
          message: `Partnerprogramm-Anmeldung (case-connect.de/partner)\n\n${angaben}`,
        },
        notiz: `Partnerprogramm-Anmeldung (case-connect.de/partner)\n\n${angaben}`,
        aufgabeTitel: 'Partnerprogramm-Anmeldung case-connect.de',
        aufgabeText: `Name: ${name}\nE-Mail: ${email}\n${angaben}`,
      });
    } catch (err) {
      console.error('Partner form HubSpot error:', err instanceof Error ? err.message : 'unbekannt');
      return NextResponse.json({ error: 'Verarbeitung fehlgeschlagen.' }, { status: 500 });
    }
  }

  // Reichweitenmessung: nur "Anfrage angekommen", ohne Formularinhalte.
  meldeServerCta(req, 'partner');

  return NextResponse.json({ ok: true });
}
