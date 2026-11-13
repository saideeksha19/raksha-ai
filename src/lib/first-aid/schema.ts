import { z } from "zod";
import { PROTOCOL_CATEGORIES, SEVERITY_LEVELS } from "./types";

const nonEmptyString = z.string().trim().min(1);
const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/u, "Expected ISO date YYYY-MM-DD");

export const severitySchema = z.object({
  level: z.enum(SEVERITY_LEVELS),
  label: nonEmptyString,
  limitations: nonEmptyString,
});

export const sourceSchema = z.object({
  name: nonEmptyString,
  url: z.string().url(),
  publisher: nonEmptyString.optional(),
});

export const protocolSchema = z.object({
  id: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u, "id must be a stable kebab-case slug"),
  version: nonEmptyString,
  title: nonEmptyString,
  category: z.enum(PROTOCOL_CATEGORIES),
  severity: severitySchema,
  summary: nonEmptyString,
  immediatePriorities: z.array(nonEmptyString).min(1),
  steps: z.array(nonEmptyString).min(1),
  actionsToAvoid: z.array(nonEmptyString).min(1),
  warningSigns: z.array(nonEmptyString).min(1),
  whenToSeekProfessionalHelp: z.array(nonEmptyString).min(1),
  whenToCallEmergencyServices: z.array(nonEmptyString).min(1),
  medicalSource: sourceSchema,
  lastReviewed: isoDate,
  tags: z.array(nonEmptyString).min(1),
  notes: z.array(nonEmptyString).optional(),
});

export const protocolListSchema = z.array(protocolSchema).superRefine((items, ctx) => {
  const seen = new Map<string, number>();
  items.forEach((item, index) => {
    const prev = seen.get(item.id);
    if (prev !== undefined) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Duplicate protocol id "${item.id}" (also at index ${prev})`,
        path: [index, "id"],
      });
    } else {
      seen.set(item.id, index);
    }
  });
});

export type ParsedProtocol = z.infer<typeof protocolSchema>;

export function validateProtocols(data: unknown) {
  return protocolListSchema.safeParse(data);
}

export function assertValidProtocols(data: unknown) {
  const result = validateProtocols(data);
  if (!result.success) {
    const messages = result.error.issues
      .map((i) => `${i.path.join(".") || "<root>"}: ${i.message}`)
      .join("; ");
    throw new Error(`Protocol dataset validation failed: ${messages}`);
  }
  return result.data;
}
