import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import MoodBackground from "../MoodBackground";
import Hero3D from "../Hero3D";
import ShimmerButton from "../effects/ShimmerButton";
import StatCounter from "../StatCounter";
import { staggerContainer, fadeUp } from "../../lib/motion-presets";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="aurora-bg noise relative overflow-hidden min-h-[92vh] flex items-center">
      <MoodBackground />
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-90 hidden md:block">
        <Hero3D />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 w-full py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.span variants={fadeUp} className="pill">
            <Icon icon="lucide:badge-check" className="w-3.5 h-3.5" style={{ color: "var(--brand)" }} />
            Built by a working esthetician
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-5xl md:text-7xl font-bold tracking-[-0.03em] leading-[1.02]"
            style={{ overflowWrap: "anywhere" }}
          >
            The barrier comes back. <span className="text-gradient">On purpose.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl text-[color:var(--text-2)] leading-relaxed max-w-2xl"
          >
            Three products. One window. The 3–12 months after isotretinoin, when your skin
            is rebuilding and every active is a risk. Nothing here you'll need to Google away.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <ShimmerButton
              background="transparent"
              className="btn-primary magnetic"
              onClick={() => {
                const el = document.getElementById("kit");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Shop the rebuild kit
            </ShimmerButton>
            <button
              onClick={() => navigate("/guide")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--text-1)] hover:text-[color:var(--brand)] transition-colors"
            >
              Read the rebuild guide
              <Icon icon="lucide:arrow-right" className="w-4 h-4" />
            </button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-14 flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <StatCounter value={3} className="text-4xl font-bold text-gradient tabular-nums" />
              <p className="mt-1 text-sm text-[color:var(--text-2)]">SKUs. No upsell ladder.</p>
            </div>
            <div>
              <StatCounter value={0} className="text-4xl font-bold text-gradient tabular-nums" />
              <p className="mt-1 text-sm text-[color:var(--text-2)]">Acids, retinoids, fragrance.</p>
            </div>
            <div>
              <StatCounter value={100} suffix="%" className="text-4xl font-bold text-gradient tabular-nums" />
              <p className="mt-1 text-sm text-[color:var(--text-2)]">Ingredients explained.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}