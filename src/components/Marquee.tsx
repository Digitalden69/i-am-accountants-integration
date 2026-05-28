// Seamless scrolling marquee of the tools we integrate with.
// Wordmarks rendered as styled text (no external logo assets / trademark files).

const tools = [
  'Xero',
  'QuickBooks',
  'Sage',
  'Dext',
  'IRIS',
  'FreeAgent',
  'TaxCalc',
  'Karbon'
];

export default function Marquee() {
  const row = [...tools, ...tools];
  return (
    <div className="marquee-mask relative overflow-hidden py-2">
      <div className="flex w-max animate-marquee items-center gap-12">
        {row.map((t, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-serif text-2xl text-cream/35 transition hover:text-cream/70"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
