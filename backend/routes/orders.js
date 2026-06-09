import { Router } from "express";
import prisma from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.post("/", async (req, res) => {
  try {
    const { shippingName, productSlugs } = req.body;
    if (!shippingName || !shippingName.trim()) return res.status(400).json({ error: "A shipping name is required." });

    const slugs = Array.isArray(productSlugs) && productSlugs.length
      ? productSlugs
      : ["reset-cleanser", "rebuild-serum", "seal-moisturizer"];

    const products = await prisma.product.findMany({ where: { slug: { in: slugs } } });
    if (!products.length) return res.status(400).json({ error: "No valid products selected." });

    // Starter kit (all three) gets a bundle price.
    const isFullKit = ["reset-cleanser", "rebuild-serum", "seal-moisturizer"].every((s) => slugs.includes(s));
    const rawTotal = products.reduce((sum, p) => sum + p.priceCents, 0);
    const totalCents = isFullKit ? Math.round(rawTotal * 0.85) : rawTotal;

    const order = await prisma.order.create({
      data: {
        customerId: req.user.id,
        email: req.user.email,
        shippingName: shippingName.trim(),
        totalCents,
        status: "confirmed",
      },
    });
    return res.status(201).json({ order });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { customerId: req.user.id },
      orderBy: { createdAt: "desc" },
    });
    return res.json({ orders });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const order = await prisma.order.findFirst({
      where: { id: req.params.id, customerId: req.user.id, userId: req.user.id },
    });
    if (!order) return res.status(404).json({ error: "Order not found." });
    return res.json({ order });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;