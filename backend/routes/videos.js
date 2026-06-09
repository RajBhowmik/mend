import { Router } from "express";
import prisma from "../config/db.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const videos = await prisma.videoPost.findMany({ orderBy: { order: "asc" } });
    return res.json({ videos });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;