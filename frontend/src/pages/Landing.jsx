import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import Nav from "../components/site/Nav";
import Footer from "../components/site/Footer";
import Hero from "../components/landing/Hero";
import PressStrip from "../components/landing/PressStrip";
import VaultStack from "../components/landing/VaultStack";
import TransparencyScanner from "../components/landing/TransparencyScanner";
import SkinTimeline from "../components/landing/SkinTimeline";
import StatsBento from "../components/landing/StatsBento";
import GuideWaitlist from "../components/landing/GuideWaitlist";
import PricingBento from "../components/landing/PricingBento";
import Testimonials from "../components/landing/Testimonials";
import FAQ from "../components/landing/FAQ";
import FinalCTA from "../components/landing/FinalCTA";
import { fetchProducts } from "../services/api";

export default function Landing() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((d) => active && setProducts(d.products))
      .catch((e) => active && setError(e.message));
    return () => {
      active = false;
    };
  }, []);

  // Cursor glow tracking.
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    function onMove(e) {
      document.documentElement.style.setProperty("--mx", e.clientX + "px");
      document.documentElement.style.setProperty("--my", e.clientY + "px");
    }
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  function retry() {
    setError(null);
    setProducts(null);
    fetchProducts()
      .then((d) => setProducts(d.products))
      .catch((e) => setError(e.message));
  }

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PressStrip />

        {error && (
          <section className="max-w-6xl mx-auto px-4 md:px-8 py-24">
            <div className="card text-center py-16">
              <Icon icon="lucide:wifi-off" className="w-8 h-8 mx-auto text-[color:var(--text-2)]" />
              <p className="mt-3 text-sm text-[color:var(--text-2)]">
                Couldn't load the products. {error}
              </p>
              <button onClick={retry} className="btn-secondary mt-5">
                Try again
              </button>
            </div>
          </section>
        )}

        {products && products.length > 0 && (
          <>
            <VaultStack products={products} />
            <TransparencyScanner />
            <SkinTimeline />
            <StatsBento />
            <GuideWaitlist />
            <PricingBento products={products} />
            <Testimonials />
            <FAQ />
            <FinalCTA />
          </>
        )}

        {!products && !error && (
          <div className="max-w-6xl mx-auto px-4 md:px-8 py-24">
            <div className="bento-grid" style={{ gridAutoRows: "12rem" }}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="card col-span-3 shimmer" style={{ minHeight: "100%" }} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}