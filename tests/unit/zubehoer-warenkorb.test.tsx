// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import Zubehoer from "@/components/sections/Zubehoer";
import { useCartStore } from "@/lib/cart-store";
import { ADDONS } from "@/lib/products";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let host: HTMLDivElement;

beforeEach(async () => {
  useCartStore.setState({ items: [], isOpen: false, lastActivity: Date.now() });
  host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  await act(async () => root.render(<Zubehoer />));
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
});

const knoepfe = () => Array.from(host.querySelectorAll<HTMLButtonElement>('button[aria-label^="In den Warenkorb"]'));

describe("/zubehoer", () => {
  it("bietet Einhell-Kit und alle neun Adapter an", () => {
    expect(ADDONS.adapters).toHaveLength(9);
    expect(knoepfe().map((k) => k.getAttribute("aria-label"))).toEqual(
      [ADDONS.einhellKit, ...ADDONS.adapters].map((a) => `In den Warenkorb: ${a.name}`),
    );
  });

  it("legt Adapter mit richtiger Kennung und richtigem Preis in den Warenkorb", async () => {
    const makita = knoepfe().find((k) => k.getAttribute("aria-label")!.includes("Makita"))!;
    await act(async () => makita.click());
    await act(async () => makita.click());
    await act(async () => knoepfe()[0].click());
    const { items, isOpen } = useCartStore.getState();
    expect(items.map((i) => [i.productId, i.quantity, i.priceNetto])).toEqual([
      ["adapter-makita", 2, 16.8],
      ["addon-einhell-kit", 1, 42.01],
    ]);
    expect(isOpen).toBe(true);
  });
});
