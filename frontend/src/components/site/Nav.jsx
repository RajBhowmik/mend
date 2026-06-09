import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";

const links = [
  { label: "The kit", to: "/#kit" },
  { label: "Ingredients", to: "/#transparency" },
  { label: "Timeline", to: "/#timeline" },
  { label: "Guide", to: "/guide" },
];

export default function Nav() {
  const { customer, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="glass-nav sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span
            className="inline-flex w-7 h-7 items-center justify-center rounded-full"
            style={{ background: "var(--brand)" }}
          >
            <Icon icon="lucide:sprout" className="w-4 h-4 text-white" />
          </span>
          <span className="text-lg font-semibold tracking-tight">Mend</span>
        </Link>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.to}
              className="text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {customer ? (
            <>
              <Link to="/account" className="text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)]">
                {customer.name.split(" ")[0]}
              </Link>
              <button onClick={logout} className="btn-secondary text-sm">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)]">
                Sign in
              </Link>
              <button onClick={() => navigate("/#kit")} className="btn-primary text-sm">
                Shop the kit
              </button>
            </>
          )}
        </div>

        <button
          className="md:hidden inline-flex w-10 h-10 items-center justify-center rounded-full hairline"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Icon icon={open ? "lucide:x" : "lucide:menu"} className="w-5 h-5" />
        </button>
      </div>

      {open && (
        <div className="md:hidden hairline-t px-4 py-4 flex flex-col gap-1 bg-[color:var(--surface)]">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.to}
              onClick={() => setOpen(false)}
              className="py-2.5 text-sm text-[color:var(--text-1)]"
            >
              {l.label}
            </a>
          ))}
          <div className="hairline-t mt-2 pt-3 flex flex-col gap-2">
            {customer ? (
              <>
                <Link to="/account" onClick={() => setOpen(false)} className="btn-secondary text-sm text-center">
                  Account
                </Link>
                <button onClick={() => { logout(); setOpen(false); }} className="btn-secondary text-sm">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary text-sm text-center">
                  Sign in
                </Link>
                <a href="/#kit" onClick={() => setOpen(false)} className="btn-primary text-sm text-center">
                  Shop the kit
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}