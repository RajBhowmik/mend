import { Router } from "express";
import prisma from "../config/db.js";

const router = Router();

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/", async (req, res) => {
  try {
    const { email, monthsPostTreatment, source } = req.body;
    if (!email || !emailRe.test(email)) return res.status(400).json({ error: "Enter a valid email." });

    const months =
      monthsPostTreatment === undefined || monthsPostTreatment === null || monthsPostTreatment === ""
        ? null
        : Number.parseInt(monthsPostTreatment, 10);

    const entry = await prisma.waitlistEntry.upsert({
      where: { email: email.toLowerCase() },
      update: {
        monthsPostTreatment: Number.isNaN(months) ? null : months,
        source: typeof source === "string" ? source.slice(0, 60) : "guide",
      },
      create: {
        email: email.toLowerCase(),
        monthsPostTreatment: Number.isNaN(months) ? null : months,
        source: typeof source === "string" ? source.slice(0, 60) : "guide",
      },
    });
    return res.status(201).json({ ok: true, id: entry.id });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;