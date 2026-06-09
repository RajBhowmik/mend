import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import Nav from "../components/site/Nav";
import Footer from "../components/site/Footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-32 text-center">
        <Icon icon="lucide:compass" className="w-10 h-10 mx-auto text-[color:var(--text-2)]" />
        <h1 className="mt-6 text-5xl font-bold tracking-[-0.03em]">Nothing here. Yet.</h1>
        <p className="mt-3 text-[color:var(--text-2)]">That page doesn't exist. The rebuild does.</p>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </main>
      <Footer />
    </>
  );
}