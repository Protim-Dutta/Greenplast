const ITEMS = [
  "German KÖMMERLING Technology",
  "Weatherproof",
  "Soundproof",
  "Energy Saving",
  "Zero Maintenance",
  "Custom Engineered",
];

export default function Marquee({ dark = false }) {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      data-testid="editorial-marquee"
      className={`relative overflow-hidden border-y ${
        dark ? "border-white/10 bg-gp-obsidian text-gp-bone" : "border-gp-emerald/15 bg-white text-gp-forest"
      } py-6`}
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="font-editorial italic text-3xl md:text-5xl px-8 opacity-90">
              {item}
            </span>
            <span className="text-gp-emerald text-2xl md:text-4xl">&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
