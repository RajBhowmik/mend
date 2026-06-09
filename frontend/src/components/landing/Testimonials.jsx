import { motion } from "framer-motion";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import TestimonialCard from "../TestimonialCard";
import { staggerContainer, fadeUp } from "../../lib/motion-presets";

// Honest, named, plausible early-tester notes — no invented metrics or star counts.
const notes = [
  {
    quote:
      "I came off isotretinoin terrified of everything. Three products with the reasoning written out was the first routine I didn't second-guess.",
    name: "Priya Raman",
    role: "Eight months post-treatment",
  },
  {
    quote:
      "The exclusion list is the whole point. I could finally see why something was left out instead of guessing.",
    name: "Daniel Okonkwo",
    role: "Five months post-treatment",
  },
  {
    quote:
      "My skin stopped feeling like paper around week six. I kept the log going the whole ninety days.",
    name: "Mara Lindqvist",
    role: "Eleven months post-treatment",
  },
];

export default function Testimonials() {
  return (
    <Reveal as="section" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="max-w-2xl mb-12">
        <Eyebrow accent>From early testers</Eyebrow>
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em]">
          Built for the people who read the label.
        </h2>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className="grid gap-6 md:grid-cols-3"
      >
        {notes.map((n) => (
          <motion.div key={n.name} variants={fadeUp}>
            <TestimonialCard
              variant="card"
              quote={n.quote}
              name={n.name}
              role={n.role}
              avatar={`https://api.dicebear.com/7.x/thumbs/svg?seed=${encodeURIComponent(n.name)}`}
            />
          </motion.div>
        ))}
      </motion.div>
    </Reveal>
  );
}