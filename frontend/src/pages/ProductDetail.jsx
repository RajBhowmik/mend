import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Nav from "../components/site/Nav";
import Footer from "../components/site/Footer";
import Eyebrow from "../components/Eyebrow";
import Skeleton from "../components/Skeleton";
import ShimmerButton from "../components/effects/ShimmerButton";
import { useAuth } from "../auth/AuthContext";
import { useToast } from "../components/site/Toast";
import { fetchProduct, createOrder } from "../services/api";
import { staggerContainer, fadeUp } from "../lib/motion-presets";

const dollars = (cents) => `$${(cents / 100).toFixed(0)}`;

export default function ProductDetail() {
  const { slug } = useParams();
  const { customer } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    let active = true;
    setProduct(null);
    setError(null);
    fetchProduct(slug)
      .then((d) => active && setProduct(d.product))
      .catch((e) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, [slug]);

  async function buy() {
    if (!customer) {
      push("Sign in to place an order.", "error");
      navigate("/login");
      return;
    }
    setPending(true);
    try {
      await createOrder({ shippingName: customer.name, productSlugs: [slug] });
      push("Order placed. On its way.");
      navigate("/account");
    } catch (e) {
      push(e.message, "error");
    } finally {
      setPending(false);
    }
  }

  const included = product?.ingredients.filter((i) => i.included) || [];
  const excluded = product?.ingredients.filter((i) => !i.included) || [];

  return (
    <>
      <Nav />
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <Link
          to="/#kit"
          className="inline-flex items-center gap-1.5 text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)] mb-8"
        >
          <Icon icon="lucide:arrow-left" className="w-4 h-4" />
          All products
        </Link>

        {error && (
          <div className="card text-center py-16">
            <Icon icon="lucide:search-x" className="w-8 h-8 mx-auto text-[color:var(--text-2)]" />
            <p className="mt-3 text-sm text-[color:var(--text-2)]">{error}</p>
            <Link to="/" className="btn-secondary mt-5">Back home</Link>
          </div>
        )}

        {!product && !error && (
          <div className="grid gap-10 lg:grid-cols-2">
            <Skeleton variant="rect" className="aspect-square w-full" />
            <div>
              <Skeleton variant="text" lines={4} />
            </div>
          </div>
        )}

        {product && (
          <>
            <div className="grid gap-10 lg:grid-cols-2 items-start">
              <figure className="border border-[color:var(--hairline)] p-1.5 rounded-3xl overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/mend-${product.slug}/1000/1000`}
                  alt={product.name}
                  className="w-full aspect-square object-cover rounded-[20px]"
                  loading="lazy"
                />
                <figcaption className="mt-2 px-2 pb-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--text-2)]">
                  FIG. 0{product.step} / {product.role}
                </figcaption>
              </figure>

              <div>
                <Eyebrow accent>{product.role}</Eyebrow>
                <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-[-0.03em]">{product.name}</h1>
                <p className="mt-2 text-xl text-[color:var(--text-2)]">{product.tagline}</p>
                <p className="mt-6 text-base leading-relaxed text-[color:var(--text-1)]">
                  {product.description}
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <span className="text-3xl font-bold tabular-nums">{dollars(product.priceCents)}</span>
                  <ShimmerButton background="transparent" className="btn-primary" onClick={buy}>
                    {pending ? "Placing…" : "Add to order"}
                  </ShimmerButton>
                </div>

                <div className="mt-8 card tile-pattern">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--text-2)]">
                    How to use
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-1)]">{product.howToUse}</p>
                </div>
              </div>
            </div>

            {/* Ingredient transparency */}
            <section className="mt-20">
              <Eyebrow>Full transparency</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em]">Every ingredient. Every exclusion.</h2>
              <p className="mt-3 max-w-2xl text-[color:var(--text-2)] leading-relaxed">
                {product.exclusionRationale}
              </p>

              <div className="grid gap-6 lg:grid-cols-2 mt-10">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="card"
                >
                  <div className="flex items-center gap-2 mb-5">
                    <Icon icon="lucide:check-circle-2" className="w-5 h-5" style={{ color: "var(--brand)" }} />
                    <h3 className="text-lg font-semibold">What's in it</h3>
                  </div>
                  <ul className="divide-y divide-[color:var(--hairline)]">
                    {included.map((ing) => (
                      <motion.li key={ing.id} variants={fadeUp} className="py-3.5">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-semibold text-[color:var(--text-1)]">{ing.name}</span>
                          <span className="text-xs text-[color:var(--text-2)] shrink-0">{ing.purpose}</span>
                        </div>
                        <p className="mt-1 text-sm text-[color:var(--text-2)] leading-relaxed">{ing.rationale}</p>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="card tile-dark"
                >
                  <div className="flex items-center gap-2 mb-5">
                    <Icon icon="lucide:circle-slash" className="w-5 h-5" style={{ color: "#38bdf8" }} />
                    <h3 className="text-lg font-semibold">What's left out — and why</h3>
                  </div>
                  <ul className="divide-y divide-white/10">
                    {excluded.map((ing) => (
                      <motion.li key={ing.id} variants={fadeUp} className="py-3.5">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-semibold">{ing.name}</span>
                          <span className="text-xs opacity-60 shrink-0">{ing.purpose}</span>
                        </div>
                        <p className="mt-1 text-sm opacity-80 leading-relaxed">{ing.rationale}</p>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}