import { Router } from "express";
import bcrypt from "bcryptjs";
import prisma from "../config/db.js";
import { signToken, requireAuth } from "../middleware/auth.js";

const router = Router();

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !emailRe.test(email)) return res.status(400).json({ error: "Enter a valid email." });
    if (!password || password.length < 8) return res.status(400).json({ error: "Password needs at least 8 characters." });
    if (!name || !name.trim()) return res.status(400).json({ error: "Tell us your name." });

    const existing = await prisma.customer.findUnique({ where: { email: email.toLowerCase() } });
    if (existing) return res.status(409).json({ error: "That email already has an account. Sign in instead." });

    const passwordHash = await bcrypt.hash(password, 10);
    const customer = await prisma.customer.create({
      data: { email: email.toLowerCase(), passwordHash, name: name.trim() },
    });
    const token = signToken({ id: customer.id, email: customer.email });
    return res.status(201).json({ token, customer: { id: customer.id, email: customer.email, name: customer.name } });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password are required." });
    const customer = await prisma.customer.findUnique({ where: { email: String(email).toLowerCase() } });
    if (!customer) return res.status(401).json({ error: "That email and password don't match." });
    const ok = await bcrypt.compare(password, customer.passwordHash);
    if (!ok) return res.status(401).json({ error: "That email and password don't match." });
    const token = signToken({ id: customer.id, email: customer.email });
    return res.json({ token, customer: { id: customer.id, email: customer.email, name: customer.name } });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    const customer = await prisma.customer.findFirst({
      where: { id: req.user.id, userId: req.user.id },
      select: { id: true, email: true, name: true, createdAt: true },
    });
    if (!customer) return res.status(404).json({ error: "Account not found." });
    return res.json({ customer });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;