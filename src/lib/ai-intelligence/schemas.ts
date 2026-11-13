import { z } from "zod";

export const AI_INTELLIGENCE_CATEGORIES = [
  "Bleeding & wounds",
  "Burns & temperature",
  "Breathing & airway",
  "Neurological & consciousness",
  "Injuries & musculoskeletal",
  "Poisoning & environment",
  "Trauma & incidents",
  "Cardiac & circulation",
  "Other / not sure",
] as const;

export const MAX_SITUATION_LENGTH = 1200;
export const MAX_MODEL_OUTPUT_LENGTH = 8000;

export const requestSchema = z.object({
  situation: z
    .string()
    .transform((s) => s.trim())
    .pipe(z.string().min(5, "Please describe the situation in a bit more detail.").max(MAX_SITUATION_LENGTH, "Situation description is too long.")),
  category: z.enum(AI_INTELLIGENCE_CATEGORIES).optional().default("Other / not sure"),
});

export type AiIntelligenceRequest = z.infer<typeof requestSchema>;

export const protocolRefSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  medicalSourceName: z.string().min(1),
  medicalSourceUrl: z.string().url(),
  lastReviewed: z.string().min(1),
});

export type ProtocolRef = z.infer<typeof protocolRefSchema>;

export const structuredGuidanceSchema = z.object({
  immediatePriority: z.string().min(1),
  recommendedImmediateActions: z.array(z.string().min(1)).min(1),
  whatNotToDo: z.array(z.string().min(1)).min(1),
  warningSigns: z.array(z.string().min(1)).min(1),
  whenToCall112: z.string().min(1),
  relevantVerifiedProtocolIds: z.array(z.string().min(1)),
  medicalSourceReferences: z.array(protocolRefSchema),
  notes: z.string().optional(),
});

export type StructuredGuidance = z.infer<typeof structuredGuidanceSchema>;

export const apiSuccessSchema = z.object({
  ok: z.literal(true),
  grounding: z.object({
    relevantProtocolIds: z.array(z.string()),
    verifiedProtocolsAvailable: z.boolean(),
  }),
  safety: z.object({
    escalationRecommended: z.boolean(),
    call112Priority: z.boolean(),
    reasons: z.array(z.string()),
  }),
  guidance: structuredGuidanceSchema,
  disclaimer: z.string(),
  source: z.literal("gemini-grounded").or(z.literal("safe-fallback")),
});

export type ApiSuccess = z.infer<typeof apiSuccessSchema>;

export const apiErrorSchema = z.object({
  ok: z.literal(false),
  error: z.string(),
  code: z.string(),
});

export type ApiError = z.infer<typeof apiErrorSchema>;
