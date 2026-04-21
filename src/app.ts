import cors from "cors";
import express from "express";
import path from "path";
import { usuariosRouter } from "./routes/usuarios";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use(express.static(path.join(process.cwd(), "public")));

  app.get("/health", (_req, res) => res.json({ ok: true }));
  app.use("/api/usuarios", usuariosRouter);

  return app;
}

