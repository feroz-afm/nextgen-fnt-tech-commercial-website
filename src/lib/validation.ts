import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(6, "Enter a valid phone number")
  .max(32)
  .regex(/^[+0-9 ()-]+$/, "Enter a valid phone number");

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(160),
  phone,
  email: z.union([z.literal(""), z.email("Enter a valid email").max(200)]),
  address: z.string().trim().min(8, "Enter your full delivery address").max(1000),
  area: z.string().trim().max(120),
  notes: z.string().trim().max(1000),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        qty: z.number().int().min(1).max(99),
        color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
        addons: z.array(z.string().max(40)).max(10).optional(),
      }),
    )
    .min(1, "Your cart is empty")
    .max(50),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(160),
  email: z.email("Enter a valid email").max(200),
  phone: z.string().trim().max(32),
  type: z.enum(["general", "quote", "partnership", "demo", "course", "lab"]),
  message: z.string().trim().min(10, "Tell us a bit more (at least 10 characters)").max(5000),
});

export const trackSchema = z.object({
  code: z.string().trim().toUpperCase().min(4).max(20),
  phone,
});

export type FormState = { ok: boolean; message: string; fieldErrors?: Record<string, string[] | undefined> };

export function fieldErrors(error: z.ZodError): Record<string, string[] | undefined> {
  return z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
}
