import { useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import DisplayHeading from "../DisplayHeading";
import BorderBeam from "../effects/BorderBeam";
import { useToast } from "../site/Toast";
import { joinWaitlist } from "../../services/api";
import { fadeUp } from "../../lib/motion-presets";

export default function GuideWaitlist() {
  const { push } = useToast();
  const [email, setEmail] = useState("");
  const [months, setMonths] = useState("");
  const [err, setErr] = useState(null);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("Enter a valid email.");
      return;
    }
    setPending(true);
    try {
      await joinWaitlist({ email, monthsPostTreatment: months, source: "landing-guide" });
      setDone(true);
      push("You're on the list. Check your inbox.");
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <Reveal as="section" id="guide" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="card tile-dark relative overflow-hidden grid gap-10 lg:grid-cols-2 items-center p-8 md:p-14">
        <BorderBeam duration={16} colorFrom="#8b5cf6" colorTo="#0ea5e9" />

        <div>
          <Eyebrow accent>The rebuild guide</Eyebrow>
          <DisplayHeading level={2} className="text-white">
            The post-Accutane guide. Gated, on purpose.
          </DisplayHeading>
          <p className="mt-4 text-base leading-relaxed opacity-80 max-w-md">
            What to use, what to skip, and what month to expect it. Written by the esthetician who
            built the line. Tell us where you are and we'll send the right chapter first.
          </p>
        </div>

        <div>
          {done ? (
            <motion.div variants={fadeUp} initial="hidden" animate="visible" className="text-center py-8">
              <Icon icon="lucide:mail-check" className="w-10 h-10 mx-auto" style={{ color: "#a78bfa" }} />
              <p className="mt-4 text-lg font-semibold">You're on the list.</p>
              <p className="mt-1 text-sm opacity-70">The first chapter is on its way.</p>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="wl-email" className="block text-sm font-medium opacity-90 mb-1.5">
                  Email
                </label>
                <input
                  id="wl-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="input"
                  style={err ? { borderColor: "#f87171" } : undefined}
                />
              </div>
              <div>
                <label htmlFor="wl-months" className="block text-sm font-medium opacity-90 mb-1.5">
                  Months since your last dose <span className="opacity-50">(optional)</span>
                </label>
                <input
                  id="wl-months"
                  type="number"
                  min="0"
                  max="48"
                  value={months}
                  onChange={(e) => setMonths(e.target.value)}
                  placeholder="e.g. 6"
                  className="input"
                />
              </div>
              {err && <p className="text-sm" style={{ color: "#fca5a5" }}>{err}</p>}
              <button type="submit" className="btn-primary w-full" disabled={pending}>
                {pending ? (
                  <>
                    <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                    Adding you…
                  </>
                ) : (
                  "Send me the guide"
                )}
              </button>
              <p className="text-xs opacity-50 text-center">No spam. The guide and the timeline series, that's it.</p>
            </form>
          )}
        </div>
      </div>
    </Reveal>
  );
}