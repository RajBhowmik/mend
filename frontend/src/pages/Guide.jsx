import { useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Nav from "../components/site/Nav";
import Footer from "../components/site/Footer";
import Eyebrow from "../components/Eyebrow";
import DisplayHeading from "../components/DisplayHeading";
import BorderBeam from "../components/effects/BorderBeam";
import { useToast } from "../components/site/Toast";
import { requestGuide } from "../services/api";
import { fadeUp } from "../lib/motion-presets";

export default function Guide() {
  const { push } = useToast();
  const [email, setEmail] = useState("");
  const [months, setMonths] = useState("");
  const [err, setErr] = useState(null);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErr("Enter a valid email.");
      return;
    }
    setPending(true);
    try {
      const r = await requestGuide({ email, monthsPostTreatment: months });
      setResult(r);
      push("You're on the list.");
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <Nav />
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <Eyebrow accent>The rebuild guide</Eyebrow>
        <DisplayHeading level={1} accent="last">
          The post-Accutane routine, month by month.
        </DisplayHeading>
        <p className="mt-5 text-lg text-[color:var(--text-2)] leading-relaxed">
          What to use. What to skip. When your skin is ready for the next thing. Tell us where you
          are in the window and we'll send the chapter that matters now first.
        </p>

        <div className="card relative overflow-hidden mt-10">
          <BorderBeam duration={16} colorFrom="#8b5cf6" colorTo="#0ea5e9" />

          {result ? (
            <motion.div variants={fadeUp} initial="hidden" animate="visible">
              <div className="flex items-center gap-2">
                <Icon icon="lucide:mail-check" className="w-6 h-6" style={{ color: "var(--brand)" }} />
                <h2 className="text-xl font-semibold">You're on the list.</h2>
              </div>
              <p className="mt-3 text-sm text-[color:var(--text-2)] leading-relaxed">
                The full guide is on its way to your inbox.
              </p>

              <div className="mt-6 rounded-2xl p-5" style={{ background: "var(--brand-soft)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <Icon icon="lucide:sparkles" className="w-4 h-4" style={{ color: "var(--brand)" }} />
                  <span className="text-xs uppercase tracking-[0.16em] font-semibold text-[color:var(--text-2)]">
                    Your preview
                  </span>
                  {result.configured === false && (
                    <span className="pill ml-auto text-[10px]">Preview not connected</span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-[color:var(--text-1)]">{result.preview}</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="g-email" className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  id="g-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="input"
                  style={err ? { borderColor: "#f87171" } : undefined}
                />
              </div>
              <div>
                <label htmlFor="g-months" className="block text-sm font-medium mb-1.5">
                  Months since your last dose <span className="text-[color:var(--text-2)]">(optional)</span>
                </label>
                <input
                  id="g-months"
                  type="number"
                  min="0"
                  max="48"
                  value={months}
                  onChange={(e) => setMonths(e.target.value)}
                  placeholder="e.g. 6"
                  className="input"
                />
                <p className="mt-1.5 text-xs text-[color:var(--text-2)]">
                  We'll tailor the first chapter to your stage.
                </p>
              </div>
              {err && <p className="text-sm text-red-500">{err}</p>}
              <button type="submit" className="btn-primary w-full" disabled={pending}>
                {pending ? (
                  <>
                    <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                    Generating your preview…
                  </>
                ) : (
                  "Send me the guide"
                )}
              </button>
              <p className="text-xs text-[color:var(--text-2)] text-center">
                Not medical advice. Always loop in your dermatologist.
              </p>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}