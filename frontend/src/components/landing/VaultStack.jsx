import { useRef } from "react";
import { useScroll, useTransform, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import Eyebrow from "../Eyebrow";
import DisplayHeading from "../DisplayHeading";

const VARIANT = {
  1: "tile-brand",
  2: "tile-accent",
  3: "tile-dark",
};

function StackCard({ product, index, total, progress }) {
  const reduce = useReducedMotion();
  const start = index / total;
  const end = (index + 1) / total;

  // Each card scales down + fades slightly as the next rises over it.
  const scale = useTransform(progress, [start, end], [1, 0.92]);
  const opacity = useTransform(progress, [start, end - 0.02, end], [1, 1, 0.4]);
  const y = useTransform(progress, [start, end], [0, -40]);

  const style = reduce ? {} : { scale, opacity, y };

  return (
    <motion.div
      style={{ ...style, zIndex: index + 1 }}
      className="sticky top-[12vh] md:top-[14vh]"
    >
      <div className={`card ${VARIANT[product.step] || "tile-feature"} relative min-h-[62vh] flex flex-col justify-between`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] opacity-70">{product.role}</span>
            <h3 className="mt-3 text-4xl md:text-5xl font-bold tracking-[-0.03em]">{product.name}</h3>
            <p className="mt-2 text-lg md:text-xl opacity-90 max-w-md">{product.tagline}</p>
          </div>
          <span className="text-6xl md:text-7xl font-bold opacity-15 tabular-nums shrink-0">
            0{product.step}
          </span>
        </div>

        <div className="grid gap-8 md:grid-cols-2 items-end mt-8">
          <p className="text-base leading-relaxed opacity-85 max-w-md">{product.description}</p>
          <div className="md:text-right">
            <p className="text-sm uppercase tracking-[0.18em] opacity-70">Excludes by design</p>
            <p className="mt-2 text-sm leading-relaxed opacity-85 max-w-sm md:ml-auto">
              {product.exclusionRationale}
            </p>
            <Link
              to={`/products/${product.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            >
              See every ingredient
              <Icon icon="lucide:arrow-up-right" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function VaultStack({ products }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const ordered = [...products].sort((a, b) => a.step - b.step);

  return (
    <section id="kit" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="max-w-2xl mb-12">
        <Eyebrow accent>The kit</Eyebrow>
        <DisplayHeading level={2} accent="last">
          One window. Three steps. Open the kit.
        </DisplayHeading>
        <p className="mt-4 text-[color:var(--text-2)] leading-relaxed">
          Cleanse. Repair. Protect. Each step does one job and stops. Scroll to open each.
        </p>
      </div>

      <div ref={containerRef} style={{ height: `${ordered.length * 80}vh` }} className="relative">
        <div className="space-y-[8vh]">
          {ordered.map((p, i) => (
            <StackCard
              key={p.id}
              product={p}
              index={i}
              total={ordered.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}