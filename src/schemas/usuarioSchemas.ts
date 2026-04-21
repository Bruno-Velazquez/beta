import { z } from "zod";

export const usuarioCreateSchema = z.object({
  nombre: z.string().min(1),
  email: z.string().email(),
  edad: z.number().int().min(0).max(150).nullable().optional(),
});

export const usuarioUpdateSchema = z
  .object({
    nombre: z.string().min(1).optional(),
    email: z.string().email().optional(),
    edad: z.number().int().min(0).max(150).nullable().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, { message: "Nada para actualizar" });

