import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import DisplayHeading from "../DisplayHeading";
import PricingTier from "../PricingTier";
import { useAuth } from "../../auth/AuthContext";
import { useToast } from "../site/Toast";
import { createOrder } from "../../services/api";

const dollars = (cents) => `$${(cents / 100).toFixed(0)}`;

export default function PricingBento({ products }) {
  const { customer } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const [pending, setPending] = useState(null);

  const ordered = [...products].sort((a, b) => a.step - b.step);
  const kitRaw = ordered.reduce((s, p) => s + p.priceCents, 0);
  const kitPrice = Math.round(kitRaw * 0.85);

  async function buyKit() {
    if (!customer) {
      push("Sign in to place an order.", "error");
      navigate("/login");
      return;
    }
    setPending("kit");
    try {
      await createOrder({
        shippingName: customer.name,
        productSlugs: ordered.map((p) => p.slug),
      });
      push("Order placed. The kit is on its way.");
      navigate("/account");
    } catch (e) {
      push(e.message, "error");
    } finally {
      setPending(null);
    }
  }

  async function buySingle(slug) {
    if (!customer) {
      push("Sign in to place an order.", "error");
      navigate("/login");
      return;
    }
    setPending(slug);
    try {
      await createOrder({ shippingName: customer.name, productSlugs: [slug] });
      push("Order placed. On its way.");
      navigate("/account");
    } catch (e) {
      push(e.message, "error");
    } finally {
      setPending(null);
    }
  }

  return (
    <Reveal as="section" id="pricing" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="max-w-2xl mb-12">
        <Eyebrow>Pricing</Eyebrow>
        <DisplayHeading level={2}>Buy the kit. Or build it slowly.</DisplayHeading>
        <p className="mt-4 text-[color:var(--text-2)] leading-relaxed">
          The full rebuild kit ships at 15% under buying each step alone. Or start with one.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <PricingTier
          variant="minimal"
          name="Single step"
          price={ordered.length ? dollars(ordered[1]?.priceCents || ordered[0].priceCents) : "—"}
          description="Start with one product. Add the rest when your skin tells you to."
          features={ordered.map((p) => `${p.name} — ${dollars(p.priceCents)}`)}
          cta={{
            label: pending === "rebuild-serum" ? "Placing…" : "Start with Rebuild",
            onClick: () => buySingle("rebuild-serum"),
            disabled: pending !== null,
          }}
        />

        <PricingTier
          variant="default"
          featured
          badge="Most popular"
          name="The rebuild kit"
          price={dollars(kitPrice)}
          period="one-time"
          description="All three steps, dosed to work together through the whole rebuild window."
          features={[
            "Reset cleanser, Rebuild serum, Seal moisturizer",
            "15% off versus buying separately",
            "90-day skin-log sequence included",
            "Full ingredient transparency on every SKU",
          ]}
          cta={{
            label: pending === "kit" ? "Placing…" : "Buy the kit",
            onClick: buyKit,
            disabled: pending !== null,
          }}
        />
      </div>
    </Reveal>
  );
}