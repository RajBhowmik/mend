import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import Nav from "../components/site/Nav";
import Footer from "../components/site/Footer";
import Eyebrow from "../components/Eyebrow";
import { useAuth } from "../auth/AuthContext";
import { useToast } from "../components/site/Toast";

export default function Login() {
  const { login, register } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState(null);
  const [pending, setPending] = useState(false);

  function update(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e) {
    e.preventDefault();
    setErr(null);
    setPending(true);
    try {
      if (mode === "register") {
        await register(form);
        push("Account created. Welcome.");
      } else {
        await login({ email: form.email, password: form.password });
        push("Signed in.");
      }
      navigate("/account");
    } catch (e2) {
      setErr(e2.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <Nav />
      <main className="max-w-md mx-auto px-4 md:px-8 py-16 md:py-24">
        <Eyebrow accent>{mode === "login" ? "Welcome back" : "Create your account"}</Eyebrow>
        <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em]">
          {mode === "login" ? "Sign in to Mend." : "Start your rebuild."}
        </h1>
        <p className="mt-2 text-sm text-[color:var(--text-2)]">
          Track orders and keep your 90-day skin log.
        </p>

        <form onSubmit={submit} className="card mt-8 space-y-5" noValidate>
          {mode === "register" && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1.5">Name</label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Your name"
                className="input"
                autoComplete="name"
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@email.com"
              className="input"
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1.5">Password</label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              placeholder={mode === "register" ? "At least 8 characters" : "Your password"}
              className="input"
              autoComplete={mode === "register" ? "new-password" : "current-password"}
            />
          </div>
          {err && <p className="text-sm text-red-500">{err}</p>}
          <button type="submit" className="btn-primary w-full" disabled={pending}>
            {pending ? (
              <>
                <Icon icon="lucide:loader-2" className="w-4 h-4 animate-spin" />
                {mode === "login" ? "Signing in…" : "Creating…"}
              </>
            ) : mode === "login" ? (
              "Sign in"
            ) : (
              "Create account"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[color:var(--text-2)]">
          {mode === "login" ? "New to Mend?" : "Already have an account?"}{" "}
          <button
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setErr(null);
            }}
            className="font-medium text-[color:var(--brand)] hover:underline"
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
        <p className="mt-4 text-center">
          <Link to="/" className="text-sm text-[color:var(--text-2)] hover:text-[color:var(--text-1)]">
            Back to home
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}