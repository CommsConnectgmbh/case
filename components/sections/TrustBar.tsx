const partner = [
  { name: 'PARAT', url: 'https://www.parat.de/', rolle: 'Gehäuse' },
  { name: 'Teltonika', url: 'https://teltonika-networks.com/', rolle: 'Router' },
  { name: 'Poynting', url: 'https://poynting.tech/', rolle: 'Antenne' },
  { name: 'Gautzsch', url: 'https://www.gautzsch-gruppe.de/', rolle: 'Distribution' },
];

export default function TrustBar() {
  return (
    <div lang="de" className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-1 border-t border-tinte/10 pt-5 text-sm text-grau">
      <p className="w-full lg:w-auto">Technologiepartner &amp; Distribution</p>
      <ul className="flex flex-wrap gap-x-8 gap-y-1">
        {partner.map((p) => (
          <li key={p.name}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 hover:underline">
              <span className="font-heading text-base font-bold text-tinte">{p.name}</span>
              {p.rolle}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
