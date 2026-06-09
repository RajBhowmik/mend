import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import StatCounter from "../StatCounter";

const stats = [
  { value: 3, suffix: "", label: "SKUs in the line", sub: "Cleanse, repair, protect. That's the whole routine.", variant: "tile-dark" },
  { value: 9, suffix: "", label: "Months in the window", sub: "The 3–12 month rebuild Mend is built around.", variant: "tile-brand" },
  { value: 0, suffix: "", label: "Fragrance allergens", sub: "Nothing on the EU's 26-allergen list.", variant: "tile-accent" },
  { value: 5, suffix: "", label: "Excluded ingredients listed", sub: "Per product, with the reason it's left out.", variant: "tile-pattern" },
];

export default function StatsBento() {
  return (
    <Reveal as="section" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="max-w-2xl mb-12">
        <Eyebrow accent>By the numbers</Eyebrow>
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em]">
          A line you can hold in one hand.
        </h2>
      </div>

      <div className="bento-grid" style={{ gridAutoRows: "13rem" }}>
        {stats.map((s, i) => (
          <article
            key={s.label}
            className={`card ${s.variant} col-span-3 md:col-span-3 flex flex-col justify-between`}
            style={{ ["--i"]: i }}
          >
            <StatCounter
              value={s.value}
              suffix={s.suffix}
              className={`count-up text-6xl font-bold tabular-nums ${s.variant === "tile-pattern" ? "text-gradient" : ""}`}
            />
            <div>
              <p className={`text-base font-semibold ${s.variant === "tile-pattern" ? "" : "text-current"}`}>
                {s.label}
              </p>
              <p className={`mt-1 text-sm ${s.variant === "tile-pattern" ? "text-[color:var(--text-2)]" : "opacity-80"}`}>
                {s.sub}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}