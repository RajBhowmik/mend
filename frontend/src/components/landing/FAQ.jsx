import Reveal from "../Reveal";
import Eyebrow from "../Eyebrow";
import DisplayHeading from "../DisplayHeading";
import FAQRow from "../FAQRow";

const faqs = [
  {
    q: "Is Mend a substitute for my dermatologist?",
    a: "No. Mend is a barrier-support routine, not medical advice. Keep your dermatologist in the loop, especially in the months right after isotretinoin.",
  },
  {
    q: "Why only three products?",
    a: "The rebuild window doesn't need a ten-step routine. It needs to cleanse without stripping, replace barrier lipids, and seal water in. That's three steps.",
  },
  {
    q: "When can I add actives back in?",
    a: "When your barrier is stable — usually toward the end of the window. The series covers the exact test we use before reintroducing acids or retinoids.",
  },
  {
    q: "What's actually excluded, and why?",
    a: "Fragrance, exfoliating acids, retinoids, drying alcohols, and heavy occlusives. Each product page lists every exclusion with the reason it's left out.",
  },
  {
    q: "What's the 90-day skin log?",
    a: "After you order, a short email sequence checks in over ninety days to collect how your skin is reacting. You can log entries in your account, and share them only if you choose to.",
  },
];

export default function FAQ() {
  return (
    <Reveal as="section" id="faq" className="max-w-3xl mx-auto px-4 md:px-8 py-24">
      <div className="mb-10">
        <Eyebrow>Questions</Eyebrow>
        <DisplayHeading level={2}>The things you'd ask before buying.</DisplayHeading>
      </div>
      <div className="divide-y divide-[color:var(--hairline)]">
        {faqs.map((f, i) => (
          <FAQRow key={f.q} question={f.q} answer={f.a} defaultOpen={i === 0} />
        ))}
      </div>
    </Reveal>
  );
}