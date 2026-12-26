import { AKKUMARKEN } from '@/lib/products';

const MARKEN = `${AKKUMARKEN.slice(0, -1).join(', ')} und ${AKKUMARKEN.at(-1)}`;

/** Markenrechtlicher Hinweis nach § 23 Nr. 3 MarkenG (Bestimmungsangabe). Steht überall, wo die Akkumarken genannt werden. */
export default function MarkenHinweis() {
  return (
    <p lang="de" className="text-sm leading-relaxed text-grau">
      {MARKEN} sind eingetragene Marken ihrer jeweiligen Inhaber. Die angebotenen Adapter werden von der
      Brennenstuhl GmbH &amp; Co. KG hergestellt und vertrieben. Es besteht keine geschäftliche Verbindung
      oder Kooperation zwischen Comms Connect GmbH und den genannten Markeninhabern. Die Markennennung
      erfolgt ausschließlich als Hinweis auf die Bestimmung der Adapter (§ 23 Nr. 3 MarkenG).
    </p>
  );
}
