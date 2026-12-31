import { stripe } from '@/lib/stripe';
import { NextResponse } from 'next/server';
import { meldeServerCta } from '@/lib/analytics/server-cta';

const PRICE_MAP: Record<string, string | undefined> = {
  'case-standard': process.env.STRIPE_PRICE_5G_STANDARD,
  'addon-einhell-kit': process.env.STRIPE_PRICE_EINHELL_KIT,
  'adapter-bosch': process.env.STRIPE_PRICE_ADAPTER_BOSCH,
  'adapter-dewalt': process.env.STRIPE_PRICE_ADAPTER_DEWALT,
  'adapter-makita': process.env.STRIPE_PRICE_ADAPTER_MAKITA,
  'adapter-festool': process.env.STRIPE_PRICE_ADAPTER_FESTOOL,
  'adapter-flex': process.env.STRIPE_PRICE_ADAPTER_FLEX,
  'adapter-metabo': process.env.STRIPE_PRICE_ADAPTER_METABO,
  'adapter-einhell': process.env.STRIPE_PRICE_ADAPTER_EINHELL,
  'adapter-hikoki': process.env.STRIPE_PRICE_ADAPTER_HIKOKI,
  'adapter-fein': process.env.STRIPE_PRICE_ADAPTER_FEIN,
};

// Stripe-Kennung für die Rechnung im Livebetrieb. Kein Zugang.
const LIVE_ACCOUNT_TAX_ID = 'txi_1TtRDBBsPi2wDzPVeAZInfAK';

export async function POST(req: Request) {
  try {
    const { items } = await req.json();

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Keine Artikel im Warenkorb.' },
        { status: 400 }
      );
    }

    // Map cart items to Stripe line items. A single unknown or unconfigured
    // product (e.g. missing price ID) must never kill the whole checkout —
    // skip the offending position and let the rest of the cart through.
    const skipped: string[] = [];
    const line_items = (items as { productId: string; quantity: number }[])
      .map((item) => {
        const priceId = PRICE_MAP[item.productId];
        if (!priceId) {
          skipped.push(item.productId);
          console.error(`Checkout: skipping unknown/unconfigured product: ${item.productId}`);
          return null;
        }
        const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
        return { price: priceId, quantity };
      })
      .filter((li): li is { price: string; quantity: number } => li !== null);

    if (line_items.length === 0) {
      return NextResponse.json(
        { error: 'Keine gültigen Artikel im Warenkorb.' },
        { status: 400 }
      );
    }

    const metadata = { source: '5g-case-shop' };
    // Im Livebetrieb fest, im Testbetrieb aus STRIPE_ACCOUNT_TAX_ID.
    const eigeneUstId = /^(sk|rk)_live_/.test(process.env.STRIPE_SECRET_KEY ?? '')
      ? LIVE_ACCOUNT_TAX_ID
      : process.env.STRIPE_ACCOUNT_TAX_ID?.trim();
    if (!eigeneUstId) {
      console.error('Checkout: STRIPE_ACCOUNT_TAX_ID fehlt, Kauf abgebrochen.');
      return NextResponse.json(
        { error: 'Fehler beim Checkout. Bitte versuchen Sie es erneut.' },
        { status: 500 }
      );
    }
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      // Die Preise sind in Stripe brutto hinterlegt ("inclusive"). Der Betrag
      // bleibt also gleich, die Umsatzsteuer steht jetzt als Zeile auf der Rechnung.
      automatic_tax: { enabled: true },
      billing_address_collection: 'required',
      shipping_address_collection: {
        allowed_countries: [
          'DE', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI',
          'FR', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
          'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
        ],
      },
      customer_creation: 'always',
      invoice_creation: {
        enabled: true,
        invoice_data: {
          metadata,
          account_tax_ids: [eigeneUstId],
          footer: 'Comms Connect GmbH · Tal 30 · 80331 München · GF: Rainer Roloff',
          custom_fields: [
            { name: 'Ansprechpartner', value: 'Rainer Roloff' },
            { name: 'Telefon', value: '+49 89 4522 1556' },
            { name: 'Website', value: 'www.comms-connect.de' },
          ],
          rendering_options: {
            amount_tax_display: 'include_inclusive_tax',
          },
        },
      },
      payment_method_types: ['card'],
      locale: 'de',
      submit_type: 'pay',
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/#shop`,
      metadata,
      payment_intent_data: { metadata },
    });

    // Reichweitenmessung: Checkout gestartet, ohne Warenkorb- oder Kundendaten.
    meldeServerCta(req, 'checkout');

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unbekannter Fehler';
    console.error('Checkout error:', message);
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
