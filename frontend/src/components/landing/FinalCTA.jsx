import { useNavigate } from "react-router-dom";
import Reveal from "../Reveal";
import PullQuote from "../PullQuote";
import ShimmerButton from "../effects/ShimmerButton";

export default function FinalCTA() {
  const navigate = useNavigate();

  return (
    <Reveal as="section" className="max-w-6xl mx-auto px-4 md:px-8 py-24">
      <div className="mb-16 max-w-3xl mx-auto text-center">
        <PullQuote attribution="The Mend formulation note" bleed>
          Your skin already knows how to rebuild. Get out of its way.
        </PullQuote>
      </div>

      <div className="card tile-dark relative overflow-hidden text-center py-16 md:py-24 px-6">
        <h2 className="text-4xl md:text-6xl font-bold tracking-[-0.03em]">
          Start the rebuild.
        </h2>
        <p className="mt-4 text-lg opacity-80 max-w-xl mx-auto">
          Three products. The reasoning written out. The window starts whenever you do.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <ShimmerButton
            background="transparent"
            className="btn-primary magnetic"
            onClick={() => {
              const el = document.getElementById("kit");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Shop the kit
          </ShimmerButton>
          <button onClick={() => navigate("/guide")} className="btn-secondary">
            Read the guide
          </button>
        </div>
      </div>
    </Reveal>
  );
}