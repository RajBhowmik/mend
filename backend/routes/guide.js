import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";
import prisma from "../config/db.js";

const router = Router();

const apiKey = process.env.ANTHROPIC_API_KEY;
const client = apiKey ? new Anthropic({ apiKey }) : null;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Generates a short, honest, personalized note for the gated rebuild guide
// based on the user's months-post-treatment. Also stores them on the waitlist.
router.post("/request", async (req, res) => {
  try {
    const { email, monthsPostTreatment } = req.body;
    if (!email || !emailRe.test(email)) return res.status(400).json({ error: "Enter a valid email." });

    const months = Number.parseInt(monthsPostTreatment, 10);
    const safeMonths = Number.isNaN(months) ? null : Math.max(0, Math.min(48, months));

    // Capture to waitlist regardless of AI availability.
    await prisma.waitlistEntry.upsert({
      where: { email: email.toLowerCase() },
      update: { monthsPostTreatment: safeMonths, source: "guide" },
      create: { email: email.toLowerCase(), monthsPostTreatment: safeMonths, source: "guide" },
    });

    if (!client) {
      return res.json({
        ok: true,
        configured: false,
        preview:
          "You're on the list. The full rebuild guide is on its way to your inbox. (Personalized preview is unavailable until an Anthropic API key is configured.)",
      });
    }

    const monthsText =
      safeMonths === null
        ? "an unspecified point in their post-isotretinoin recovery"
        : `${safeMonths} month${safeMonths === 1 ? "" : "s"} post-isotretinoin`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      system:
        "You are a credentialed esthetician writing a brief, honest preview note for someone in the post-isotretinoin (Accutane) skin-rebuild window. Be factual and calm. No hype words. No medical diagnosis. No guarantees. 3-4 short sentences. Use plain, declarative sentences. Never invent statistics.",
      messages: [
        {
          role: "user",
          content: `Write a short personalized preview for someone who is ${monthsText}. Mention what their barrier is likely doing at this stage and one realistic priority for the next month. Keep it under 90 words.`,
        },
      ],
    });

    const preview = message.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    return res.json({ ok: true, configured: true, preview });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;