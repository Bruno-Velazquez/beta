import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Usuario } from "../entities/Usuario";
import { usuarioCreateSchema, usuarioUpdateSchema } from "../schemas/usuarioSchemas";

export const usuariosRouter = Router();

usuariosRouter.post("/", async (req, res) => {
  const parsed = usuarioCreateSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const repo = AppDataSource.getRepository(Usuario);
  const usuario = repo.create(parsed.data);

  try {
    const saved = await repo.save(usuario);
    return res.status(201).json(saved);
  } catch (err: any) {
    const message = typeof err?.message === "string" ? err.message : "Error al crear usuario";
    if (message.toLowerCase().includes("unique")) {
      return res.status(409).json({ error: "Email ya existe" });
    }
    return res.status(500).json({ error: "Error al crear usuario" });
  }
});

usuariosRouter.get("/", async (_req, res) => {
  const repo = AppDataSource.getRepository(Usuario);
  const usuarios = await repo.find({ order: { id: "ASC" } });
  return res.json(usuarios);
});

usuariosRouter.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "id inválido" });

  const repo = AppDataSource.getRepository(Usuario);
  const usuario = await repo.findOne({ where: { id } });
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });
  return res.json(usuario);
});

usuariosRouter.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "id inválido" });

  const parsed = usuarioUpdateSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const repo = AppDataSource.getRepository(Usuario);
  const usuario = await repo.findOne({ where: { id } });
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

  repo.merge(usuario, parsed.data);
  try {
    const saved = await repo.save(usuario);
    return res.json(saved);
  } catch (err: any) {
    const message = typeof err?.message === "string" ? err.message : "Error al actualizar usuario";
    if (message.toLowerCase().includes("unique")) {
      return res.status(409).json({ error: "Email ya existe" });
    }
    return res.status(500).json({ error: "Error al actualizar usuario" });
  }
});

usuariosRouter.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "id inválido" });

  const repo = AppDataSource.getRepository(Usuario);
  const usuario = await repo.findOne({ where: { id } });
  if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

  await repo.remove(usuario);
  return res.status(204).send();
});

