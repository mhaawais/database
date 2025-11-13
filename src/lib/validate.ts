// src/lib/validate.ts
import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

export const createPostSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  userId: z.number().int().positive(),
});
