// Links in Ratgeber-Absätzen: [Text](/pfad) oder [Text](https://…).
// Andere Ziele (http:, javascript:) bleiben als reiner Text stehen.
export type AbsatzTeil = { text: string; href?: string };

export function zerlegeAbsatz(absatz: string): AbsatzTeil[] {
  const teile: AbsatzTeil[] = [];
  let pos = 0;
  for (const m of absatz.matchAll(/\[([^\]]+)\]\((\/(?!\/)[^)\s]*|https:\/\/[^)\s]+)\)/g)) {
    if (m.index > pos) teile.push({ text: absatz.slice(pos, m.index) });
    teile.push({ text: m[1], href: m[2] });
    pos = m.index + m[0].length;
  }
  if (pos < absatz.length) teile.push({ text: absatz.slice(pos) });
  return teile;
}
