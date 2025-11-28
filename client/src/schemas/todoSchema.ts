// src/schemas/todoSchema.ts
import { z } from "zod";

export const todoSchema = z.object({
  title: z.string().min(1, "Title required"),
  description: z.string().optional(),
  dueDate: z.string().optional()
});
