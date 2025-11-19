import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string({ required_error: "El email es obligatorio" })
    .email("Ingresa un email válido")
    .min(1, "El email es obligatorio"),
  password: z
    .string({ required_error: "La contraseña es obligatoria" })
    .min(1, "La contraseña es obligatoria")
    .regex(
      /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "La contraseña debe contener al menos una letra mayúscula, una letra minúscula y un número"
    ),
});

export const registerSchema = z.object({
  username: z
    .string({ required_error: "El usuario es obligatorio" })
    .min(1, "El usuario es obligatorio"),
  email: z
    .string({ required_error: "El email es obligatorio" })
    .email("Ingresa un email válido")
    .min(1, "El email es obligatorio"),
  password: z
    .string({ required_error: "La contraseña es obligatoria" })
    .min(1, "La contraseña es obligatoria")
    .regex(
      /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "La contraseña debe contener al menos una letra mayúscula, una letra minúscula y un número"
    ),
});

export type RegisterSchema = z.infer<typeof registerSchema>;

export type LoginSchema = z.infer<typeof loginSchema>;
