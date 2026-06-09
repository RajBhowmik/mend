import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import DisplayHeading from "../DisplayHeading";
import BorderBeam from "../effects/BorderBeam";
import { fadeUp, staggerContainer } from "../../lib/motion-presets";

// The signature moment: a "Google-it" simulator. Tap an ingredient people
// usually have to research, and Mend tells you up front whether it's in or out,
// and why. This is the brand thesis made interactive.
const SCANS = [
  {
    name: "Fragrance",
    inci: "Parfum",
    verdict: "out",
    line: "Excluded from all three. The single most common reactivity trigger in thinned post-isotretinoin skin.",
    icon: "lucide:flask-conical-off",
  },
  {
    name: "Glycolic acid",
    inci: "Glycolic Acid",
    verdict: "out",
    line: "Excluded. Your cell turnover is already recalibrating — added acids set the rebuild back.",
    icon: "lucide:circle-slash",
  },
  {
    name: "Ceramides NP/AP/EOP",
    inci: "Ceramide complex",
    verdict: "in",
    line: "In Rebuild, dosed at the 3:1:1 ratio your stratum corneum actually uses.",
    icon: "lucide:check-circle-2",
  },
  {
    name: "Denatured alcohol",
    inci: "Alcohol Denat.",
    verdict: "out",
    line: "Excluded. The 'fast-absorb' feel comes at the cost of barrier moisture.",
    icon: "lucide:circle-slash",
  },
  {
    name: "Squalane",
    inci: "Squalane",
    verdict: "in",
    line: "In Seal. Mimics your own skin lipids for non-comedogenic occlusion.",
    icon: "lucide:check-circle-2",
  },
  {
    name: "Retinaldehyde",
    inci: "Retinaldehyde",
    verdict: "out",
    line: "Excluded. Reintroducing a retinoid now re-triggers the cycle you just left.",
    icon: "lucide:circle-slash",
  },
];

export default function TransparencyScanner() {
  const [active, setActive] = useState(SCANS[0]);

  return (
    <Reveal as="section" id="transparency" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="max-w-2xl mb-12">
        <Eyebrow accent>The transparency scanner</Eyebrow>
        <DisplayHeading level={2} accent="last">
          Tap an ingredient you'd usually Google.
        </DisplayHeading>
        <p className="mt-4 text-[color:var(--text-2)] leading-relaxed">
          Every answer Mend would give you, up front. In, or out, and the reason. No INListing
          you have to decode at midnight.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] items-stretch">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="grid grid-cols-2 gap-3 content-start"
        >
          {SCANS.map((s) => {
            const on = active.name === s.name;
            return (
              <motion.button
                key={s.name}
                variants={fadeUp}
                onClick={() => setActive(s)}
                className="text-left rounded-2xl px-4 py-4 transition-colors duration-200 hairline"
                style={{
                  background: on ? "var(--brand-soft)" : "var(--surface)",
                  borderColor: on ? "var(--brand)" : "var(--hairline)",
                }}
                aria-pressed={on}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[color:var(--text-1)] truncate">{s.name}</span>
                  <span
                    className="text-[10px] uppercase tracking-[0.16em] font-semibold shrink-0"
                    style={{ color: s.verdict === "in" ? "var(--brand)" : "var(--accent-600)" }}
                  >
                    {s.verdict === "in" ? "In" : "Out"}
                  </span>
                </span>
                <span className="mt-1 block text-xs text-[color:var(--text-2)] truncate">{s.inci}</span>
              </motion.button>
            );
          })}
        </motion.div>

        <div className="card tile-dark relative overflow-hidden flex flex-col justify-center min-h-[280px]">
          <BorderBeam duration={14} colorFrom="#8b5cf6" colorTo="#0ea5e9" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <Icon
                icon={active.icon}
                className="w-10 h-10 mb-5"
                style={{ color: active.verdict === "in" ? "#a78bfa" : "#38bdf8" }}
              />
              <p className="text-xs uppercase tracking-[0.2em] opacity-60">
                {active.verdict === "in" ? "We put it in" : "We leave it out"}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">{active.name}</h3>
              <p className="mt-1 text-sm opacity-50">{active.inci}</p>
              <p className="mt-5 text-base leading-relaxed opacity-90">{active.line}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  );
}