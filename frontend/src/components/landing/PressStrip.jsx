import Marquee from "../effects/Marquee";

// Honest framing: these are the kinds of communities the brand speaks to,
// not fabricated press logos or partner claims.
const tags = [
  "Post-isotretinoin communities",
  "Barrier-repair readers",
  "Ingredient skeptics",
  "Esthetician-led",
  "Fragrance-free routines",
  "The rebuild window",
];

export default function PressStrip() {
  return (
    <section className="py-12 border-y border-[color:var(--hairline)]">
      <p className="text-center text-xs uppercase tracking-[0.2em] text-[color:var(--text-2)] mb-6">
        Made for
      </p>
      <Marquee pauseOnHover className="[--duration:32s]">
        {tags.map((t) => (
          <span
            key={t}
            className="mx-8 text-base font-medium text-[color:var(--text-2)] whitespace-nowrap"
          >
            {t}
          </span>
        ))}
      </Marquee>
    </section>
  );
}