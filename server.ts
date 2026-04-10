import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "MarkdownOS X API is running" });
  });

  // Auth routes (Placeholders for now)
  app.post("/api/auth/register", (req, res) => {
    res.status(501).json({ message: "Not implemented" });
  });

  app.post("/api/auth/login", (req, res) => {
    res.status(501).json({ message: "Not implemented" });
  });

  // Notes routes (Placeholders for now)
  app.get("/api/notes", (req, res) => {
    res.json([]);
  });

  // AI routes (Placeholders for now)
  app.post("/api/ai/process", (req, res) => {
    res.status(501).json({ message: "Not implemented" });
  });

  // Analytics routes (Placeholders for now)
  app.get("/api/analytics", (req, res) => {
    res.json({
      writingPatterns: {},
      noteActivity: [],
      keywords: [],
      productivity: 0
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MarkdownOS X Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
