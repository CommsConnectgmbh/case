// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ClearCartOnMount from "@/app/success/ClearCartOnMount";
import CartDrawer from "@/components/ui/CartDrawer";
import SitzungLaden from "@/components/ui/SitzungLaden";
import { useCartStore } from "@/lib/cart-store";
import { beendeKasse, merkeKasse } from "@/lib/sitzungsspeicher";
import { useLanguageStore } from "@/lib/i18n/language-store";
import { ADDONS, AKKUMARKEN } from "@/lib/products";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const KORB = "cc_warenkorb";
const SPRACHE = "cc_sprache";
const lege = (key: string, state: unknown) => sessionStorage.setItem(key, JSON.stringify({ state, version: 0 }));
const leeren = () => {
  useCartStore.setState({ items: [], isOpen: false, lastActivity: Date.now() });
  useLanguageStore.setState({ language: "de" });
  sessionStorage.clear();
  history.replaceState(null, "", "/");
};

let root: Root | null = null;
let host: HTMLElement;
async function zeige(el: React.ReactNode) {
  host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  await act(async () => root!.render(el));
}

beforeEach(leeren);
afterEach(async () => {
  if (root) await act(async () => root!.unmount());
  root = null;
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

describe("Warenkorb über Seitenwechsel", () => {
  it("speichert nur Kennung und Menge, nie Name oder Preis", () => {
    useCartStore.getState().addItem({ productId: "adapter-makita", name: "x", priceNetto: 1 });
    const { state } = JSON.parse(sessionStorage.getItem(KORB)!);
    expect(state.items).toEqual([{ productId: "adapter-makita", quantity: 1 }]);
    expect(state).not.toHaveProperty("isOpen");
  });

  it("lädt bekannte Artikel, Name und Preis kommen aus lib/products.ts", async () => {
    lege(KORB, { items: [{ productId: "adapter-makita", quantity: 2, name: "Falsch", priceNetto: 0.01 }], lastActivity: Date.now() });
    expect(useCartStore.getState().items).toEqual([]);
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toEqual([
      { productId: "adapter-makita", quantity: 2, priceNetto: 16.8, name: "Brennenstuhl Adapter – Makita" },
    ]);
    expect(useCartStore.getState().isOpen).toBe(false);
  });

  it("verwirft unbekannte Kennungen, ungültige Mengen und Doppelte", async () => {
    lege(KORB, {
      items: [
        { productId: "gibt-es-nicht", quantity: 1 },
        { productId: "__proto__", quantity: 1 },
        { productId: "adapter-bosch", quantity: 1.5 },
        { productId: "adapter-fein", quantity: 0 },
        { productId: "adapter-flex", quantity: "3" },
        { productId: "adapter-hikoki", quantity: -1 },
        null,
        { productId: "case-standard", quantity: 1 },
        { productId: "case-standard", quantity: 5 },
      ],
      lastActivity: Date.now(),
    });
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items.map((i) => [i.productId, i.quantity, i.priceNetto])).toEqual([["case-standard", 1, 1999]]);
  });

  it("verwirft abgelaufene Körbe und kaputten Speicher", async () => {
    lege(KORB, { items: [{ productId: "case-standard", quantity: 1 }], lastActivity: Date.now() - 16 * 60 * 1000 });
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toEqual([]);
    lege(KORB, { items: "x", lastActivity: "y" });
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toEqual([]);
    sessionStorage.setItem(KORB, "{kaputt");
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("gesperrter Speicher verhindert den Einkauf nicht", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("gesperrt");
    });
    expect(() => useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 })).not.toThrow();
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("verwirft einen Zeitstempel aus der Zukunft", async () => {
    lege(KORB, { items: [{ productId: "case-standard", quantity: 1 }], lastActivity: Date.now() + 60 * 60 * 1000 });
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toEqual([]);
    // auch aus der Ablage, sonst gilt er später doch wieder
    expect(JSON.parse(sessionStorage.getItem(KORB)!).state.items).toEqual([]);
  });

  it("abgelaufene Ablage ersetzt auch den Korb im Arbeitsspeicher", async () => {
    useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 });
    lege(KORB, { items: [], lastActivity: Date.now() - 16 * 60 * 1000 });
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("ohne Ablage (gesperrter Speicher) bleibt der Korb im Arbeitsspeicher", async () => {
    useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 });
    sessionStorage.clear();
    await useCartStore.persist.rehydrate();
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it("die Kasse merkt sich die Kennung vor dem Wechsel zu Stripe", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ id: "cs_test_9", url: "#kasse" })));
    await zeige(<CartDrawer />);
    await act(async () => useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 }));
    const knopf = [...host.querySelectorAll("button")].find((b) => b.textContent === "Zur Kasse")!;
    await act(async () => knopf.click());
    vi.unstubAllGlobals();
    expect(beendeKasse("cs_test_9")).toBe(true);
    expect(beendeKasse("cs_test_9")).toBe(false);
  });

  it("während die Kasse lädt, lässt sich der Korb im Dialog nicht ändern", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    await zeige(<CartDrawer />);
    await act(async () => useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 }));
    const knoepfe = [...host.querySelectorAll<HTMLButtonElement>("button")];
    await act(async () => knoepfe.find((b) => b.textContent === "Zur Kasse")!.click());
    vi.unstubAllGlobals();
    const aendern = knoepfe.filter((b) => /^(Entfernen|Menge)/.test(b.getAttribute("aria-label") ?? ""));
    expect(aendern).toHaveLength(3);
    expect(aendern.every((b) => b.disabled)).toBe(true);
  });

  const korb = () => lege(KORB, { items: [{ productId: "case-standard", quantity: 1 }], lastActivity: Date.now() });
  const erfolg = async (suche: string) => {
    history.replaceState(null, "", `/success${suche}`);
    await zeige(<ClearCartOnMount />);
    await act(async () => root!.unmount());
    root = null;
    await useCartStore.persist.rehydrate();
    return useCartStore.getState().items.length;
  };

  it("/success leert den gespeicherten Warenkorb nach einem Kauf", async () => {
    korb();
    merkeKasse("cs_test_1");
    expect(await erfolg("?session_id=cs_test_1")).toBe(0);
  });

  it("/success ohne eigene Kasse oder mit schon verarbeiteter Kennung lässt den Warenkorb stehen", async () => {
    korb();
    expect(await erfolg("")).toBe(1);
    expect(await erfolg("?session_id=cs_fremd")).toBe(1);
    merkeKasse("cs_test_1");
    merkeKasse("cs_test_2");
    expect(await erfolg("?session_id=cs_test_1")).toBe(0);
    korb();
    expect(await erfolg("?session_id=cs_test_2")).toBe(0);
    korb();
    expect(await erfolg("?session_id=cs_test_1")).toBe(1);
  });

  it("zurück aus dem Seitencache nach dem Kauf: gekaufte Artikel kommen nicht wieder", async () => {
    await zeige(<SitzungLaden />);
    await act(async () => useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 }));
    // Die Erfolgsseite hat den Speicher geleert, diese Seite lag eingefroren daneben.
    lege(KORB, { items: [], lastActivity: Date.now() });
    await act(async () => {
      window.dispatchEvent(Object.assign(new Event("pageshow"), { persisted: true }));
    });
    expect(useCartStore.getState().items).toEqual([]);
    useCartStore.getState().closeCart();
    expect(JSON.parse(sessionStorage.getItem(KORB)!).state.items).toEqual([]);
  });
});

describe("Sprache über Seitenwechsel", () => {
  it("lädt eine bekannte Sprache, verwirft unbekannte", async () => {
    lege(SPRACHE, { language: "fr" });
    await useLanguageStore.persist.rehydrate();
    expect(useLanguageStore.getState().language).toBe("fr");
    for (const falsch of ["xx", "constructor", 1, null]) {
      leeren();
      lege(SPRACHE, { language: falsch });
      await useLanguageStore.persist.rehydrate();
      expect(useLanguageStore.getState().language).toBe("de");
    }
  });
});

describe("Warenkorb als Dialog", () => {
  const taste = (key: string, shiftKey = false) =>
    act(async () => {
      (document.activeElement ?? document.body).dispatchEvent(new KeyboardEvent("keydown", { key, shiftKey, bubbles: true, cancelable: true }));
    });

  it("Name, Fokus hinein, Fokusfalle, Escape, Fokus zurück", async () => {
    const ausloeser = document.body.appendChild(document.createElement("button"));
    await zeige(<CartDrawer />);
    ausloeser.focus();
    await act(async () => useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 }));

    const dialog = host.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(document.getElementById(dialog.getAttribute("aria-labelledby")!)?.textContent).toBe("Warenkorb");
    expect(dialog.contains(document.activeElement)).toBe(true);

    const knoepfe = dialog.querySelectorAll("button");
    knoepfe[knoepfe.length - 1].focus();
    await taste("Tab");
    expect(document.activeElement).toBe(knoepfe[0]);
    await taste("Tab", true);
    expect(document.activeElement).toBe(knoepfe[knoepfe.length - 1]);

    await taste("Escape");
    expect(useCartStore.getState().isOpen).toBe(false);
    expect(document.activeElement).toBe(ausloeser);
  });

  it("trägt die gewählte Sprache selbst, auch auf deutschen Unterseiten", async () => {
    useLanguageStore.setState({ language: "fr" });
    await zeige(<CartDrawer />);
    await act(async () => useCartStore.getState().openCart());
    expect(host.querySelector('[role="dialog"]')!.getAttribute("lang")).toBe("fr");
  });

  it("nach dem Entfernen des letzten Artikels bleibt der Fokus im Dialog", async () => {
    await zeige(<CartDrawer />);
    await act(async () => useCartStore.getState().addItem({ productId: "case-standard", name: "K", priceNetto: 1999 }));
    const dialog = host.querySelector<HTMLElement>('[role="dialog"]')!;
    const weg = dialog.querySelector<HTMLButtonElement>('button[aria-label^="Entfernen"]')!;
    weg.focus();
    await act(async () => weg.click());
    expect(useCartStore.getState().items).toEqual([]);
    expect(dialog.contains(document.activeElement)).toBe(true);
  });
});

describe("Akkumarken", () => {
  it("zehn Marken aus neun Adaptern, jede steht im Namen ihres Adapters", () => {
    expect([...AKKUMARKEN].sort()).toEqual(
      ["Bosch Professional", "DeWalt", "Einhell", "Fein", "Festool", "Flex", "Hikoki", "Makita", "Metabo CAS", "Milwaukee"],
    );
    for (const a of ADDONS.adapters) for (const m of a.marken) expect(a.name).toContain(m);
  });
});
