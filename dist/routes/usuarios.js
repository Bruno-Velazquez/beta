"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usuariosRouter = void 0;
const express_1 = require("express");
const data_source_1 = require("../data-source");
const Usuario_1 = require("../entities/Usuario");
const usuarioSchemas_1 = require("../schemas/usuarioSchemas");
exports.usuariosRouter = (0, express_1.Router)();
exports.usuariosRouter.post("/", async (req, res) => {
    const parsed = usuarioSchemas_1.usuarioCreateSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const repo = data_source_1.AppDataSource.getRepository(Usuario_1.Usuario);
    const usuario = repo.create(parsed.data);
    try {
        const saved = await repo.save(usuario);
        return res.status(201).json(saved);
    }
    catch (err) {
        const message = typeof err?.message === "string" ? err.message : "Error al crear usuario";
        if (message.toLowerCase().includes("unique")) {
            return res.status(409).json({ error: "Email ya existe" });
        }
        return res.status(500).json({ error: "Error al crear usuario" });
    }
});
exports.usuariosRouter.get("/", async (_req, res) => {
    const repo = data_source_1.AppDataSource.getRepository(Usuario_1.Usuario);
    const usuarios = await repo.find({ order: { id: "ASC" } });
    return res.json(usuarios);
});
exports.usuariosRouter.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id))
        return res.status(400).json({ error: "id inválido" });
    const repo = data_source_1.AppDataSource.getRepository(Usuario_1.Usuario);
    const usuario = await repo.findOne({ where: { id } });
    if (!usuario)
        return res.status(404).json({ error: "Usuario no encontrado" });
    return res.json(usuario);
});
exports.usuariosRouter.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id))
        return res.status(400).json({ error: "id inválido" });
    const parsed = usuarioSchemas_1.usuarioUpdateSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const repo = data_source_1.AppDataSource.getRepository(Usuario_1.Usuario);
    const usuario = await repo.findOne({ where: { id } });
    if (!usuario)
        return res.status(404).json({ error: "Usuario no encontrado" });
    repo.merge(usuario, parsed.data);
    try {
        const saved = await repo.save(usuario);
        return res.json(saved);
    }
    catch (err) {
        const message = typeof err?.message === "string" ? err.message : "Error al actualizar usuario";
        if (message.toLowerCase().includes("unique")) {
            return res.status(409).json({ error: "Email ya existe" });
        }
        return res.status(500).json({ error: "Error al actualizar usuario" });
    }
});
exports.usuariosRouter.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id))
        return res.status(400).json({ error: "id inválido" });
    const repo = data_source_1.AppDataSource.getRepository(Usuario_1.Usuario);
    const usuario = await repo.findOne({ where: { id } });
    if (!usuario)
        return res.status(404).json({ error: "Usuario no encontrado" });
    await repo.remove(usuario);
    return res.status(204).send();
});
//# sourceMappingURL=usuarios.js.map