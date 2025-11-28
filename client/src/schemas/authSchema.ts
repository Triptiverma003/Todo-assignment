// src/schemas/authSchema.ts
import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Min 6 characters")
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Min 6 characters")
});

export const forgotSchema = z.object({
  email: z.string().email("Invalid email")
});

export const resetSchema = z.object({
  password: z.string().min(6, "Min 6 characters")
});
