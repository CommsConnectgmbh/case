import { NextResponse } from 'next/server';
import { meldeServerCta } from '@/lib/analytics/server-cta';
import { clientIp, formularDrossel, pruefeZeit } from '@/lib/formular-drossel';
import { hubspotEingang } from '@/lib/hubspot-formular';

// Kontaktformular case-connect.de.
// Schutz (Sicherheitswelle 6, 30.11.2026): Honeypot, Mindestzeit (_t),
// dauerhafte Drossel je IP, je E-Mail-Adresse und gesamt in Supabase
// (lib/formular-drossel.ts; vorher nur im Speicher einer Serverless-Instanz).
// Ohne erreichbare Drossel wird nichts verarbeitet (503). HubSpot: nie an
// bestehende Kontakte schreiben (lib/hubspot-formular.ts).

const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const text = (v: unknown, max = 5000) => String(v ?? '').trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Ungültige Anfrage.' }, { status: 400 });
  }

  // Honeypot: real users never fill the hidden "company" field.
  // Bots that auto-complete every input do — silently accept and drop.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  if (pruefeZeit(body._t) !== 'ok') {
    return NextResponse.json({ error: 'Bitte einen Moment warten und erneut absenden.' }, { status: 400 });
  }

  const name = text(body.name, 200);
  const email = text(body.email, 254);
  const phone = text(body.phone, 100);
  const message = text(body.message);

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Pflichtfelder fehlen.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Ungültige E-Mail-Adresse.' }, { status: 400 });
  }

  let drossel: string;
  try {
    drossel = await formularDrossel('case-kontakt', clientIp((n) => req.headers.get(n)), email);
  } catch {
    console.error('Kontakt: Drossel nicht erreichbar');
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

  const hubspotToken = process.env.HUBSPOT_API_TOKEN;
  if (hubspotToken) {
    try {
      const [firstname, ...rest] = name.split(' ');
      await hubspotEingang(hubspotToken, {
        kontakt: {
          firstname,
          lastname: rest.join(' ') || '',
          email,
          phone,
          hs_lead_status: 'NEW',
          // `message` is a standard HubSpot contact property (multi-line text)
          // used by HubSpot's own forms — the correct place for free text.
          message,
        },
        aufgabeTitel: 'Kontaktformular case-connect.de',
        aufgabeText: `Name: ${name}\nE-Mail: ${email}\nTelefon: ${phone || '—'}\n\nNachricht:\n${message}`,
      });
    } catch (err) {
      console.error('Contact form HubSpot error:', err instanceof Error ? err.message : 'unbekannt');
      return NextResponse.json({ error: 'Verarbeitung fehlgeschlagen.' }, { status: 500 });
    }
  }

  // Reichweitenmessung: nur "Anfrage angekommen", ohne Formularinhalte.
  meldeServerCta(req, 'kontakt_gesendet');

  return NextResponse.json({ ok: true });
}
