import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "../components/site/Nav";
import Footer from "../components/site/Footer";
import Eyebrow from "../components/Eyebrow";
import Skeleton from "../components/Skeleton";
import { useAuth } from "../auth/AuthContext";
import { useToast } from "../components/site/Toast";
import { fetchOrders, fetchSkinLogs, createSkinLog, deleteSkinLog } from "../services/api";
import { fadeUp, staggerContainer } from "../lib/motion-presets";

const dollars = (cents) => `$${(cents / 100).toFixed(2)}`;

const REACTIONS = [
  { key: "calm", label: "Calm", icon: "lucide:smile", color: "var(--brand)" },
  { key: "improving", label: "Improving", icon: "lucide:trending-up", color: "var(--accent)" },
  { key: "tight", label: "Tight", icon: "lucide:minus", color: "#d97706" },
  { key: "irritated", label: "Irritated", icon: "lucide:flame", color: "#dc2626" },
  { key: "breakout", label: "Breakout", icon: "lucide:zap", color: "#db2777" },
];

const reactionMeta = (k) => REACTIONS.find((r) => r.key === k) || REACTIONS[0];

export default function Account() {
  const { customer, loading } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();

  const [orders, setOrders] = useState(null);
  const [logs, setLogs] = useState(null);
  const [error, setError] = useState(null);

  const [day, setDay] = useState("");
  const [reaction, setReaction] = useState("calm");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [formErr, setFormErr] = useState(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!loading && !customer) navigate("/login");
  }, [loading, customer, navigate]);

  useEffect(() => {
    if (!customer) return;
    let active = true;
    Promise.all([fetchOrders(), fetchSkinLogs()])
      .then(([o, l]) => {
        if (!active) return;
        setOrders(o.orders);
        setLogs(l.entries);
      })
      .catch((e) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, [customer]);

  async function addLog(e) {
    e.preventDefault();
    setFormErr(null);
    const d = parseInt(day, 10);
    if (Number.isNaN(d) || d < 1 || d > 90) {
      setFormErr("Day must be between 1 and 90.");
      return;
    }
    setPending(true);
    try {
      const { entry } = await createSkinLog({ dayNumber: d, reaction, note, consentToShare: consent });
      setLogs((prev) => [...(prev || []), entry].sort((a, b) => a.dayNumber - b.dayNumber));
      setDay("");
      setNote("");
      setConsent(false);
      setReaction("calm");
      push("Logged. Day " + d + " saved.");
    } catch (e2) {
      setFormErr(e2.message);
    } finally {
      setPending(false);
    }
  }

  async function removeLog(id, dayNumber) {
    try {
      await deleteSkinLog(id);
      setLogs((prev) => prev.filter((l) => l.id !== id));
      push("Day " + dayNumber + " removed.");
    } catch (e) {
      push(e.message, "error");
    }
  }

  if (loading || !customer) {
    return (
      <>
        <Nav />
        <main className="max-w-5xl mx-auto px-4 md:px-8 py-24">
          <Skeleton variant="text" lines={3} />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      <main className="max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <Eyebrow accent>Your account</Eyebrow>
        <h1 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
          Hello, {customer.name.split(" ")[0]}.
        </h1>
        <p className="mt-2 text-sm text-[color:var(--text-2)]">
          Your orders and your 90-day skin log live here.
        </p>

        {error && (
          <div className="card mt-8 flex items-center gap-3">
            <Icon icon="lucide:alert-circle" className="w-5 h-5 text-red-500" />
            <span className="text-sm text-[color:var(--text-2)]">{error}</span>
          </div>
        )}

        {/* Orders */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-5">Orders</h2>
          {!orders ? (
            <div className="card"><Skeleton variant="text" lines={3} /></div>
          ) : orders.length === 0 ? (
            <div className="card text-center py-14">
              <Icon icon="lucide:package-open" className="w-8 h-8 mx-auto text-[color:var(--text-2)]" />
              <p className="mt-3 text-sm text-[color:var(--text-2)]">Nothing here. Yet.</p>
              <button onClick={() => navigate("/#kit")} className="btn-primary mt-5">Shop the kit</button>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="card flex items-center justify-between gap-4 py-5">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">Order #{o.id.slice(0, 8)}</p>
                    <p className="text-xs text-[color:var(--text-2)] mt-0.5">
                      {new Date(o.createdAt).toLocaleDateString()} · {o.shippingName}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-semibold tabular-nums">{dollars(o.totalCents)}</p>
                    <span className="pill mt-1 capitalize">{o.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Skin log */}
        <section className="mt-16">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="text-xl font-semibold">90-day skin log</h2>
            {logs && logs.length > 0 && (
              <span className="text-xs text-[color:var(--text-2)] tabular-nums">
                {logs.length} {logs.length === 1 ? "entry" : "entries"}
              </span>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-[360px_1fr] items-start">
            <form onSubmit={addLog} className="card tile-pattern space-y-4">
              <div>
                <label htmlFor="day" className="block text-sm font-medium mb-1.5">Day (1–90)</label>
                <input
                  id="day"
                  type="number"
                  min="1"
                  max="90"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  placeholder="e.g. 14"
                  className="input"
                />
              </div>
              <div>
                <span className="block text-sm font-medium mb-2">How does it feel?</span>
                <div className="flex flex-wrap gap-2">
                  {REACTIONS.map((r) => {
                    const on = reaction === r.key;
                    return (
                      <button
                        key={r.key}
                        type="button"
                        onClick={() => setReaction(r.key)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium hairline transition-colors"
                        style={{
                          background: on ? "var(--brand-soft)" : "var(--surface)",
                          borderColor: on ? "var(--brand)" : "var(--hairline)",
                        }}
                        aria-pressed={on}
                      >
                        <Icon icon={r.icon} className="w-3.5 h-3.5" style={{ color: r.color }} />
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <label htmlFor="note" className="block text-sm font-medium mb-1.5">
                  Note <span className="text-[color:var(--text-2)]">(optional)</span>
                </label>
                <textarea
                  id="note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  maxLength={1000}
                  placeholder="What changed today?"
                  className="input resize-none"
                />
              </div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[color:var(--brand)]"
                />
                <span className="text-xs text-[color:var(--text-2)] leading-relaxed">
                  I'm okay sharing this entry as feedback / UGC. You can leave this unchecked.
                </span>
              </label>
              {formErr && <p className="text-sm text-red-500">{formErr}</p>}
              <button type="submit" className="btn-primary w-full" disabled={pending}>
                {pending ? "Saving…" : "Log today"}
              </button>
            </form>

            <div>
              {!logs ? (
                <div className="card"><Skeleton variant="text" lines={4} /></div>
              ) : logs.length === 0 ? (
                <div className="card text-center py-14">
                  <Icon icon="lucide:notebook-pen" className="w-8 h-8 mx-auto text-[color:var(--text-2)]" />
                  <p className="mt-3 text-sm text-[color:var(--text-2)]">
                    No entries yet. Begin with day one.
                  </p>
                </div>
              ) : (
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="space-y-3"
                >
                  <AnimatePresence mode="popLayout">
                    {logs.map((l) => {
                      const m = reactionMeta(l.reaction);
                      return (
                        <motion.li
                          key={l.id}
                          layout
                          variants={fadeUp}
                          exit={{ opacity: 0, scale: 0.97 }}
                          className="card flex items-start gap-4 py-5"
                        >
                          <span
                            className="inline-flex w-11 h-11 items-center justify-center rounded-full shrink-0"
                            style={{ background: "var(--brand-soft)" }}
                          >
                            <Icon icon={m.icon} className="w-5 h-5" style={{ color: m.color }} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold tabular-nums">Day {l.dayNumber}</span>
                              <span className="text-xs text-[color:var(--text-2)] capitalize">· {l.reaction}</span>
                              {l.consentToShare && (
                                <span className="pill text-[10px]">Shared</span>
                              )}
                            </div>
                            {l.note && (
                              <p className="mt-1 text-sm text-[color:var(--text-2)] leading-relaxed break-words">
                                {l.note}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => removeLog(l.id, l.dayNumber)}
                            className="shrink-0 inline-flex w-8 h-8 items-center justify-center rounded-full hover:bg-black/5 transition-colors"
                            aria-label={`Delete day ${l.dayNumber}`}
                          >
                            <Icon icon="lucide:trash-2" className="w-4 h-4 text-[color:var(--text-2)]" />
                          </button>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </motion.ul>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}