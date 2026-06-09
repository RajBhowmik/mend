import { Router } from "express";
import prisma from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const REACTIONS = ["calm", "improving", "tight", "irritated", "breakout"];

router.use(requireAuth);

router.get("/", async (req, res) => {
  try {
    const entries = await prisma.skinLogEntry.findMany({
      where: { customerId: req.user.id },
      orderBy: { dayNumber: "asc" },
    });
    return res.json({ entries });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { dayNumber, reaction, note, consentToShare } = req.body;
    const day = Number.parseInt(dayNumber, 10);
    if (Number.isNaN(day) || day < 1 || day > 90) {
      return res.status(400).json({ error: "Day must be between 1 and 90." });
    }
    if (!REACTIONS.includes(reaction)) {
      return res.status(400).json({ error: "Choose a reaction from the list." });
    }
    const entry = await prisma.skinLogEntry.create({
      data: {
        customerId: req.user.id,
        dayNumber: day,
        reaction,
        note: typeof note === "string" ? note.slice(0, 1000) : "",
        consentToShare: Boolean(consentToShare),
      },
    });
    return res.status(201).json({ entry });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const existing = await prisma.skinLogEntry.findFirst({
      where: { id: req.params.id, customerId: req.user.id, userId: req.user.id },
    });
    if (!existing) return res.status(404).json({ error: "Entry not found." });
    await prisma.skinLogEntry.delete({ where: { id: existing.id, userId: req.user.id } });
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;