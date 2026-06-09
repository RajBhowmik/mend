import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const cols = [
  {
    title: "The line",
    links: [
      { label: "Reset cleanser", to: "/products/reset-cleanser" },
      { label: "Rebuild serum", to: "/products/rebuild-serum" },
      { label: "Seal moisturizer", to: "/products/seal-moisturizer" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Rebuild guide", to: "/guide" },
      { label: "Ingredient policy", to: "/#transparency" },
      { label: "The timeline", to: "/#timeline" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", to: "/login" },
      { label: "Your skin log", to: "/account" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="glass mt-24">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex w-7 h-7 items-center justify-center rounded-full"
                style={{ background: "var(--brand)" }}
              >
                <Icon icon="lucide:sprout" className="w-4 h-4 text-white" />
              </span>
              <span className="text-lg font-semibold tracking-tight">Mend</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-2)] max-w-xs">
              Barrier repair for the post-isotretinoin rebuild window. Built by a working
              esthetician. Nothing to Google away.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs uppercase tracking-[0.18em] text-[color:var(--text-2)] mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-[color:var(--text-1)] hover:text-[color:var(--brand)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline-t mt-12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-[color:var(--text-2)]">
            © {new Date().getFullYear()} Mend Skin Co. Not medical advice. Talk to your dermatologist.
          </p>
          <p className="text-xs text-[color:var(--text-2)] tabular-nums">Formulated in small batches.</p>
        </div>
      </div>
    </footer>
  );
}