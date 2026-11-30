import { beforeEach, describe, expect, it, vi } from "vitest";

// Sicherheitswelle 6: Widerruf/Kontakt/Partner als Mail-Relay und HubSpot-Schreibweg.
// Resend, HubSpot (fetch) und Drossel sind Doubles, die jeden Aufruf mitschreiben.

const mails: { to: string; subject: string; text?: string; html?: string }[] = [];
let resendFehler = false; // Bestaetigung an Absender von Resend abgelehnt (error-Feld)
let internFehler: "nein" | "error" | "wirft" = "nein"; // interne Meldung an WIDERRUF_NOTIFY
let aufgabeStatus = 201; // HubSpot-Aufgabe
vi.mock("resend", () => ({
  Resend: class {
    emails = {
      send: async (m: (typeof mails)[number]) => {
        mails.push(m);
        if (m.to === "intern@case.test") {
          if (internFehler === "wirft") throw new Error("Netz");
          if (internFehler === "error") return { data: null, error: { message: "x" } };
          return { data: { id: "i" }, error: null };
        }
        return resendFehler ? { data: null, error: { message: "x" } } : { data: { id: "x" }, error: null };
      },
    };
  },
}));
vi.mock("next/server", async (orig) => {
  const mod = await orig<typeof import("next/server")>();
  return { ...mod, after: () => undefined };
});

const drosselAufrufe: [string, string, string][] = [];
let drosselAntwort: string | Error = "ok";
vi.mock("@/lib/formular-drossel", async (orig) => {
  const mod = await orig<typeof import("@/lib/formular-drossel")>();
  return {
    ...mod,
    formularDrossel: async (scope: string, ip: string, email: string) => {
      drosselAufrufe.push([scope, ip, email]);
      if (drosselAntwort instanceof Error) throw drosselAntwort;
      return drosselAntwort;
    },
  };
});

type HsAufruf = { methode: string; pfad: string; body: Record<string, unknown> | null };
const hubspot: HsAufruf[] = [];
let kontaktStatus = 201;
vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
  const u = new URL(url);
  if (u.host !== "api.hubapi.com") throw new Error(`unerwarteter Abruf ${url}`);
  hubspot.push({ methode: init.method || "GET", pfad: u.pathname, body: init.body ? JSON.parse(String(init.body)) : null });
  if (u.pathname === "/crm/v3/objects/contacts")
    return new Response(JSON.stringify(kontaktStatus < 300 ? { id: "neu-1" } : { message: "Contact already exists" }), { status: kontaktStatus });
  if (u.pathname === "/crm/v3/objects/tasks" && aufgabeStatus >= 300) return new Response("{}", { status: aufgabeStatus });
  return new Response(JSON.stringify({ id: "x" }), { status: 201 });
});

vi.stubEnv("HUBSPOT_API_TOKEN", "pat-test");
vi.stubEnv("RESEND_API_KEY", "re_test");
vi.stubEnv("WIDERRUF_NOTIFY", "intern@case.test");

const widerruf = await import("@/app/api/widerruf/route");
const contact = await import("@/app/api/contact/route");
const partner = await import("@/app/api/partner/route");

const SPAM = {
  name: "Gewinnspiel Jetzt-klicken https://spam.example/name",
  contractRef: "BESTELLNR https://spam.example/ref",
  contractDate: "DATUMTEXT spam",
  reason: "GRUNDTEXT https://spam.example/grund",
};

function post(url: string, body: Record<string, unknown>) {
  return new Request(`https://case-connect.de${url}`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-real-ip": "203.0.113.9", referer: "https://case-connect.de/", host: "case-connect.de" },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  mails.length = 0;
  hubspot.length = 0;
  drosselAufrufe.length = 0;
  drosselAntwort = "ok";
  kontaktStatus = 201;
  resendFehler = false;
  internFehler = "nein";
  aufgabeStatus = 201;
});

describe("Widerruf: Bestätigung ohne Formularwerte", () => {
  it("nur Vorgangsnummer, Eingangszeit und feste Texte an den Absender", async () => {
    const res = await widerruf.POST(post("/api/widerruf", { ...SPAM, email: "opfer@example.org", _t: 5000 }));
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.ref).toMatch(/^[A-HJ-NP-Z2-9]{8}$/);
    const an = mails.filter((m) => m.to === "opfer@example.org");
    expect(an).toHaveLength(1);
    const inhalt = `${an[0].subject}\n${an[0].text}\n${an[0].html ?? ""}`;
    for (const w of ["Gewinnspiel", "spam.example", "BESTELLNR", "DATUMTEXT", "GRUNDTEXT", "opfer@example.org"]) expect(inhalt).not.toContain(w);
    expect(an[0].subject).toBe(`Eingangsbestätigung Ihres Widerrufs (${json.ref}) – 5G Case`);
    expect(an[0].text).toContain(`Vorgangsnummer: ${json.ref}`);
    expect(an[0].text).toMatch(/Eingegangen am: \d{2}\.\d{2}\.\d{4}, \d{2}:\d{2} Uhr/);
    expect(an[0].text).toContain("Comms Connect GmbH");
    // Intern alles, als ungeprüft markiert.
    const intern = mails.filter((m) => m.to === "intern@case.test");
    expect(intern).toHaveLength(1);
    expect(intern[0].text).toContain("GRUNDTEXT");
    expect(intern[0].text).toContain("ungeprüft");
  });

  it("HubSpot: nur eine Aufgabe ohne Zuordnung, kein Kontakt, keine Suche, keine Notiz", async () => {
    await widerruf.POST(post("/api/widerruf", { ...SPAM, email: "opfer@example.org", _t: 5000 }));
    expect(hubspot.map((h) => `${h.methode} ${h.pfad}`)).toEqual(["POST /crm/v3/objects/tasks"]);
    const p = hubspot[0].body as { properties: Record<string, string>; associations?: unknown };
    expect(p.associations).toBeUndefined();
    expect(p.properties.hs_task_status).toBe("NOT_STARTED");
    expect(p.properties.hs_task_body).not.toContain("<script");
  });

  it("HTML im Freitext wird für HubSpot maskiert", async () => {
    await widerruf.POST(post("/api/widerruf", { name: "Max <script>x</script>", email: "a@b.de", _t: 5000 }));
    expect((hubspot[0].body as { properties: Record<string, string> }).properties.hs_task_body).toContain("&lt;script&gt;");
  });

  it("Reihenfolge: erst HubSpot-Aufgabe und interne Meldung, dann Bestätigung", async () => {
    await widerruf.POST(post("/api/widerruf", { name: "Max Muster", email: "a@b.de", _t: 5000 }));
    expect(mails.map((m) => m.to)).toEqual(["intern@case.test", "a@b.de"]);
    expect(hubspot.map((h) => h.pfad)).toEqual(["/crm/v3/objects/tasks"]);
  });

  it("Bestätigung von Resend abgelehnt: erfasst, mailFailed=true", async () => {
    resendFehler = true;
    const res = await widerruf.POST(post("/api/widerruf", { name: "Max Muster", email: "a@b.de", _t: 5000 }));
    expect(res.status).toBe(200);
    expect((await res.json()).mailFailed).toBe(true);
  });

  for (const intern of ["error", "wirft"] as const) {
    it(`HubSpot ok, interne Mail ${intern}: erfasst (HubSpot), Bestätigung geht raus`, async () => {
      internFehler = intern;
      const res = await widerruf.POST(post("/api/widerruf", { name: "Max Muster", email: "a@b.de", _t: 5000 }));
      expect(res.status).toBe(200);
      expect((await res.json()).mailFailed).toBe(false);
      expect(mails.filter((m) => m.to === "a@b.de")).toHaveLength(1);
    });
    it(`HubSpot scheitert UND interne Mail ${intern}: 503, KEINE Bestätigung`, async () => {
      aufgabeStatus = 500;
      internFehler = intern;
      const res = await widerruf.POST(post("/api/widerruf", { name: "Max Muster", email: "a@b.de", _t: 5000 }));
      expect(res.status).toBe(503);
      expect((await res.json()).error).toContain("info@comms-connect.de");
      expect(mails.filter((m) => m.to === "a@b.de")).toHaveLength(0);
    });
  }

  it("HubSpot scheitert, interne Mail ok: erfasst, Betreff markiert, Bestätigung geht raus", async () => {
    aufgabeStatus = 403;
    const res = await widerruf.POST(post("/api/widerruf", { name: "Max Muster", email: "a@b.de", _t: 5000 }));
    expect(res.status).toBe(200);
    expect(mails[0].subject).toContain("HubSpot-Aufgabe FEHLGESCHLAGEN");
    expect(mails.map((m) => m.to)).toEqual(["intern@case.test", "a@b.de"]);
  });

  it("ohne HubSpot- und Resend-Schlüssel: 503, nichts bestätigt", async () => {
    vi.stubEnv("HUBSPOT_API_TOKEN", "");
    vi.stubEnv("RESEND_API_KEY", "");
    try {
      const res = await widerruf.POST(post("/api/widerruf", { name: "Max Muster", email: "a@b.de", _t: 5000 }));
      expect(res.status).toBe(503);
      expect(mails).toHaveLength(0);
    } finally {
      vi.stubEnv("HUBSPOT_API_TOKEN", "pat-test");
      vi.stubEnv("RESEND_API_KEY", "re_test");
    }
  });
});

const FAELLE = [
  { name: "widerruf", route: () => widerruf, url: "/api/widerruf", scope: "case-widerruf", body: { name: "Max Muster", email: "a@b.de" }, honey: { company: "x" } },
  { name: "kontakt", route: () => contact, url: "/api/contact", scope: "case-kontakt", body: { name: "Max Muster", email: "a@b.de", message: "Hallo" }, honey: { company: "x" } },
  { name: "partner", route: () => partner, url: "/api/partner", scope: "case-partner", body: { name: "Max Muster", firma: "M GmbH", email: "a@b.de" }, honey: { website: "x" } },
] as const;

describe.each(FAELLE)("$name: Drossel, Honeypot, Mindestzeit", (f) => {
  it("Drossel bekommt Scope, IP und E-Mail", async () => {
    const res = await f.route().POST(post(f.url, { ...f.body, _t: 5000 }));
    expect(res.status).toBe(200);
    expect(drosselAufrufe).toEqual([[f.scope, "203.0.113.9", "a@b.de"]]);
  });
  for (const grund of ["global", "ip", "email_hour", "email_day"]) {
    it(`gedrosselt (${grund}): 429, keine Mail, kein HubSpot`, async () => {
      drosselAntwort = grund;
      const res = await f.route().POST(post(f.url, { ...f.body, _t: 5000 }));
      expect(res.status).toBe(429);
      expect(mails).toHaveLength(0);
      expect(hubspot).toHaveLength(0);
    });
  }
  it("Drossel nicht erreichbar: 503, keine Mail, kein HubSpot", async () => {
    drosselAntwort = new Error("weg");
    const res = await f.route().POST(post(f.url, { ...f.body, _t: 5000 }));
    expect(res.status).toBe(503);
    expect(mails).toHaveLength(0);
    expect(hubspot).toHaveLength(0);
  });
  it("Honeypot: ok ohne Drossel, Mail oder HubSpot", async () => {
    const res = await f.route().POST(post(f.url, { ...f.body, ...f.honey, _t: 5000 }));
    expect(res.status).toBe(200);
    expect(drosselAufrufe).toHaveLength(0);
    expect(mails).toHaveLength(0);
    expect(hubspot).toHaveLength(0);
  });
  for (const t of [undefined, "", 0, 2999, "abc"]) {
    it(`_t=${String(t)}: 400 ohne Wirkung`, async () => {
      const res = await f.route().POST(post(f.url, { ...f.body, ...(t === undefined ? {} : { _t: t }) }));
      expect(res.status).toBe(400);
      expect(drosselAufrufe).toHaveLength(0);
      expect(mails).toHaveLength(0);
      expect(hubspot).toHaveLength(0);
    });
  }
  for (const email of ["a@b.de, c@d.de", "a@b.de;c@d.de", "Name <a@b.de>"]) {
    it(`E-Mail ${JSON.stringify(email)} abgelehnt`, async () => {
      const res = await f.route().POST(post(f.url, { ...f.body, email, _t: 5000 }));
      expect(res.status).toBe(400);
      expect(mails).toHaveLength(0);
      expect(hubspot).toHaveLength(0);
    });
  }
});

describe("Kontakt/Partner: nie an bestehende HubSpot-Kontakte schreiben", () => {
  it("Kontakt, bekannte Adresse (409): Aufgabe ohne Zuordnung, keine Suche, keine Notiz", async () => {
    kontaktStatus = 409;
    const res = await contact.POST(post("/api/contact", { name: "Max", email: "chef@bestand.de", message: "untergeschoben", _t: 5000 }));
    expect(res.status).toBe(200);
    expect(hubspot.map((h) => `${h.methode} ${h.pfad}`)).toEqual(["POST /crm/v3/objects/contacts", "POST /crm/v3/objects/tasks"]);
    const t = hubspot[1].body as { properties: Record<string, string>; associations?: unknown };
    expect(t.associations).toBeUndefined();
    expect(t.properties.hs_task_subject).toContain("bekannte Adresse, ungeprüft");
    expect(t.properties.hs_task_body).toContain("untergeschoben");
  });
  it("Partner, neue Adresse: Kontakt plus Notiz genau am neuen Kontakt", async () => {
    await partner.POST(post("/api/partner", { name: "Max", firma: "M GmbH", email: "neu@example.org", _t: 5000 }));
    expect(hubspot.map((h) => `${h.methode} ${h.pfad}`)).toEqual(["POST /crm/v3/objects/contacts", "POST /crm/v3/objects/notes"]);
    expect(JSON.stringify(hubspot[1].body)).toContain('"id":"neu-1"');
  });
  it("Partner, bekannte Adresse (409): Aufgabe, keine Notiz an Bestand", async () => {
    kontaktStatus = 409;
    await partner.POST(post("/api/partner", { name: "Max", firma: "M GmbH", email: "chef@bestand.de", _t: 5000 }));
    expect(hubspot.map((h) => `${h.methode} ${h.pfad}`)).toEqual(["POST /crm/v3/objects/contacts", "POST /crm/v3/objects/tasks"]);
  });
  it("Kontakt, anderer HubSpot-Fehler (400): Aufgabe statt Verlust", async () => {
    kontaktStatus = 400;
    await contact.POST(post("/api/contact", { name: "Max", email: "x@y.de", message: "m", _t: 5000 }));
    expect(hubspot.map((h) => h.pfad)).toEqual(["/crm/v3/objects/contacts", "/crm/v3/objects/tasks"]);
    expect((hubspot[1].body as { properties: Record<string, string> }).properties.hs_task_subject).not.toContain("bekannte Adresse");
  });
});
