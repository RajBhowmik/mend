import { Router } from "express";
import prisma from "../config/db.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: { step: "asc" },
      include: { ingredients: { orderBy: { included: "desc" } } },
    });
    return res.json({ products });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: { ingredients: { orderBy: [{ included: "desc" }, { name: "asc" }] } },
    });
    if (!product) return res.status(404).json({ error: "That product doesn't exist." });
    return res.json({ product });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/:slug/ingredients", async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug: req.params.slug },
      include: { ingredients: { orderBy: [{ included: "desc" }, { name: "asc" }] } },
    });
    if (!product) return res.status(404).json({ error: "That product doesn't exist." });
    return res.json({
      included: product.ingredients.filter((i) => i.included),
      excluded: product.ingredients.filter((i) => !i.included),
      exclusionRationale: product.exclusionRationale,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;