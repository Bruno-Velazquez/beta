"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usuarioUpdateSchema = exports.usuarioCreateSchema = void 0;
const zod_1 = require("zod");
exports.usuarioCreateSchema = zod_1.z.object({
    nombre: zod_1.z.string().min(1),
    email: zod_1.z.string().email(),
    edad: zod_1.z.number().int().min(0).max(150).nullable().optional(),
});
exports.usuarioUpdateSchema = zod_1.z
    .object({
    nombre: zod_1.z.string().min(1).optional(),
    email: zod_1.z.string().email().optional(),
    edad: zod_1.z.number().int().min(0).max(150).nullable().optional(),
})
    .refine((v) => Object.keys(v).length > 0, { message: "Nada para actualizar" });
//# sourceMappingURL=usuarioSchemas.js.map