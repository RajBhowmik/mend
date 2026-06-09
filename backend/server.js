import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

import prisma from "./config/db.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import waitlistRoutes from "./routes/waitlist.js";
import videoRoutes from "./routes/videos.js";
import skinlogRoutes from "./routes/skinlogs.js";
import guideRoutes from "./routes/guide.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "1mb" }));

// Global API rate limit + stricter auth limit.
app.use("/api", rateLimit({ windowMs: 60_000, max: 120 }));
app.use("/api/auth", rateLimit({ windowMs: 60_000, max: 10 }));

app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", db: "ok" });
  } catch {
    res.status(503).json({ status: "down", db: "fail" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/waitlist", waitlistRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/skinlogs", skinlogRoutes);
app.use("/api/guide", guideRoutes);

// Serve the built SPA.
const distPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(distPath));
app.get("*", (req, res) => {
  if (req.path.startsWith("/api")) {
    return res.status(404).json({ error: "Not found." });
  }
  res.sendFile(path.join(distPath, "index.html"));
});

// Error sanitization.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Mend API listening on ${PORT}`);
});

function shutdown() {
  server.close(() => {
    prisma.$disconnect().finally(() => process.exit(0));
  });
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);