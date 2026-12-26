/** Zweispaltige Datentabelle; auf schmalen Geräten stehen Bezeichnung und Wert untereinander. */
export default function Tabelle({ titel, zeilen }: { titel: string; zeilen: readonly { label: string; value: string }[] }) {
  return (
    <table className="w-full text-left text-[15px] leading-relaxed">
      <caption className="pb-3 text-left font-heading text-xl font-bold">{titel}</caption>
      <tbody>
        {zeilen.map((z) => (
          <tr key={z.label} className="block border-t border-tinte/10 py-3 sm:table-row sm:py-0">
            <th scope="row" className="block font-normal text-grau sm:table-cell sm:w-[30%] sm:py-3 sm:pr-6 sm:align-top">{z.label}</th>
            <td className="block sm:table-cell sm:py-3">{z.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
