import { z } from "zod";

export const SUBJECTS = ["job", "purchase", "partnership", "other"] as const;
export type Subject = (typeof SUBJECTS)[number];

/** Error messages are translation keys (Contact.form.errors.*). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "name" }).max(120, { error: "name" }),
  email: z.string().trim().pipe(z.email({ error: "email" }).max(200, { error: "email" })),
  phone: z
    .string()
    .trim()
    .max(30, { error: "phone" })
    .refine((v) => v === "" || /^[+()\d\s.-]{6,30}$/.test(v), { error: "phone" })
    .optional()
    .default(""),
  subject: z.enum(SUBJECTS, { error: "subject" }),
  message: z
    .string()
    .trim()
    .min(10, { error: "message" })
    .max(5000, { error: "message" }),
  /** Honeypot: humans never see or fill this field. */
  website: z.string().optional().default(""),
  locale: z.enum(["fr", "en"]).optional().default("fr"),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type FieldErrors = Partial<Record<"name" | "email" | "phone" | "subject" | "message", string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof FieldErrors;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
