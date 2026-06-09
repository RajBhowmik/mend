import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    slug: "reset-cleanser",
    name: "Reset",
    role: "Step 01 — Cleanse",
    tagline: "A cleanser that takes nothing away.",
    description:
      "A non-foaming gel-to-milk cleanser built for skin that can no longer tolerate stripping. No sulfates. No fragrance. It lifts the day and leaves your acid mantle exactly where it was.",
    priceCents: 2800,
    step: 1,
    howToUse:
      "Morning and night. Massage a dime onto dry or damp skin for thirty seconds. Rinse with lukewarm water. Pat — never rub — dry.",
    exclusionRationale:
      "Post-isotretinoin skin has a thinned barrier and reduced sebum. Foaming surfactants and essential oils that read as 'natural' are the most common reactivity trigger in this window, so both are excluded by design.",
  },
  {
    slug: "rebuild-serum",
    name: "Rebuild",
    role: "Step 02 — Repair",
    tagline: "The barrier, brick by brick.",
    description:
      "A ceramide and panthenol serum dosed at the ratios your stratum corneum actually uses. It rebuilds the lipid matrix that isotretinoin spent months suppressing — without acids, without retinaldehyde, without a single ingredient that asks your skin to work harder.",
    priceCents: 4800,
    step: 2,
    howToUse:
      "Morning and night, after Reset. Press three to four drops over slightly damp skin. Wait sixty seconds before the next step.",
    exclusionRationale:
      "No exfoliating acids, no retinoids, no vitamin C in L-ascorbic form. The rebuild window is not the time to introduce actives that increase cell turnover — your turnover is already recalibrating on its own.",
  },
  {
    slug: "seal-moisturizer",
    name: "Seal",
    role: "Step 03 — Protect",
    tagline: "Lock it in. Keep it there.",
    description:
      "An occlusive-but-breathable cream with squalane and a touch of cholesterol to close the routine. It traps the water Rebuild brought in and gives the barrier a stable roof to repair under overnight.",
    priceCents: 3800,
    step: 3,
    howToUse:
      "The final step, morning and night. Warm a pea-sized amount between fingers and press over the face and neck. By day, follow with mineral SPF.",
    exclusionRationale:
      "No mineral oil-forward heaviness that traps heat, no drying alcohols used as a 'fast-absorb' shortcut. Occlusion here is selective: keep water in, let the skin breathe.",
  },
];

const ingredientsBySlug = {
  "reset-cleanser": [
    { name: "Glycerin", inciName: "Glycerin", purpose: "Humectant", included: true, rationale: "Draws water into the upper layers without disrupting the barrier." },
    { name: "Coco-Glucoside", inciName: "Coco-Glucoside", purpose: "Mild cleansing agent", included: true, rationale: "A sugar-derived surfactant chosen for its low irritation profile versus sulfates." },
    { name: "Panthenol", inciName: "Panthenol", purpose: "Soothing pro-vitamin", included: true, rationale: "Calms reactivity that lingers post-treatment." },
    { name: "Sodium Lauryl Sulfate", inciName: "Sodium Lauryl Sulfate", purpose: "Foaming surfactant", included: false, rationale: "Excluded — it strips the acid mantle the rebuild window is trying to restore." },
    { name: "Essential Oils", inciName: "Various", purpose: "Fragrance", included: false, rationale: "Excluded — the leading reactivity trigger in thinned, post-isotretinoin skin." },
  ],
  "rebuild-serum": [
    { name: "Ceramide Complex (NP, AP, EOP)", inciName: "Ceramide NP / AP / EOP", purpose: "Barrier lipids", included: true, rationale: "Dosed at the 3:1:1 ratio the stratum corneum naturally uses." },
    { name: "Panthenol", inciName: "Panthenol", purpose: "Repair pro-vitamin", included: true, rationale: "Supports keratinocyte recovery during rebuild." },
    { name: "Sodium Hyaluronate", inciName: "Sodium Hyaluronate", purpose: "Humectant", included: true, rationale: "Low-molecular-weight for shallow, comfortable hydration." },
    { name: "Glycolic Acid", inciName: "Glycolic Acid", purpose: "Exfoliating acid", included: false, rationale: "Excluded — turnover is already recalibrating; added acids set it back." },
    { name: "Retinaldehyde", inciName: "Retinaldehyde", purpose: "Retinoid", included: false, rationale: "Excluded — reintroducing retinoids in this window re-triggers the cycle you just left." },
  ],
  "seal-moisturizer": [
    { name: "Squalane", inciName: "Squalane", purpose: "Emollient", included: true, rationale: "Mimics skin's own lipids; non-comedogenic occlusion." },
    { name: "Cholesterol", inciName: "Cholesterol", purpose: "Barrier lipid", included: true, rationale: "The third lipid in the barrier triad, usually forgotten." },
    { name: "Allantoin", inciName: "Allantoin", purpose: "Soothing agent", included: true, rationale: "Reduces the tightness common after isotretinoin." },
    { name: "Denatured Alcohol", inciName: "Alcohol Denat.", purpose: "Fast-absorb solvent", included: false, rationale: "Excluded — the 'quick-dry' feel comes at the cost of barrier moisture." },
    { name: "Mineral Oil (heavy grade)", inciName: "Paraffinum Liquidum", purpose: "Heavy occlusive", included: false, rationale: "Excluded — traps heat and can flare reactive skin." },
  ],
};

const videos = [
  { title: "Month 3 — Why your skin still feels like paper", timelineLabel: "Month 3", description: "The barrier is at its thinnest right after you stop. Here is what is actually happening in the skin.", videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U", thumbnailUrl: "https://picsum.photos/seed/mend-video-3/640/360", durationSeconds: 92, order: 1 },
  { title: "Month 6 — The oil comes back (and what to do)", timelineLabel: "Month 6", description: "Sebum production restarts unevenly. Reading the signs before you over-correct.", videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4", thumbnailUrl: "https://picsum.photos/seed/mend-video-6/640/360", durationSeconds: 78, order: 2 },
  { title: "Month 9 — When can I add an active again?", timelineLabel: "Month 9", description: "The single test I give every client before reintroducing acids or retinoids.", videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ", thumbnailUrl: "https://picsum.photos/seed/mend-video-9/640/360", durationSeconds: 105, order: 3 },
  { title: "Month 12 — What 'healed' actually looks like", timelineLabel: "Month 12", description: "Setting honest expectations for the end of the rebuild window.", videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U", thumbnailUrl: "https://picsum.photos/seed/mend-video-12/640/360", durationSeconds: 88, order: 4 },
];

async function main() {
  for (const p of products) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
    await prisma.ingredient.deleteMany({ where: { productId: product.id } });
    const ings = ingredientsBySlug[p.slug] || [];
    for (const ing of ings) {
      await prisma.ingredient.create({ data: { ...ing, productId: product.id } });
    }
  }

  await prisma.videoPost.deleteMany({});
  for (const v of videos) {
    await prisma.videoPost.create({ data: v });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });