import { z } from "zod";

export const RequirementSchema = z
  .object({
    id: z.string(),
    text: z.string(),
    category: z.enum([
      "pages", "features", "design", "content",
      "deadline", "budget", "tech", "other",
    ]),
    status: z.enum(["confirmed", "unclear", "missing"]),
    quote: z.string().nullable(),
    reason: z.string(),
    clarification: z.string().nullable().default(null),
    flagged: z.boolean().optional(),
    position: z
      .object({
        start: z.number().int().nonnegative(),
        end: z.number().int().nonnegative(),
      })
      .nullable()
      .optional(),
    supportStatus: z
      .enum(["supported", "unsupported", "support not checked"])
      .optional(),
  })
  .refine(
    (r) =>
      r.status === "missing"
        ? r.quote === null
        : r.flagged === true || (r.quote !== null && r.quote.trim() !== ""),
    { message: "Confirmed and unclear items need a quote." }
  );

export const MissingDecisionSchema = z.object({
  id: z.string(),
  decision: z.string(),
  question: z.string(),
  reason: z.string(),
  impact: z.object({
    cost: z.number().int().min(1).max(5),
    scope: z.number().int().min(1).max(5),
    time: z.number().int().min(1).max(5),
  }),
});

export const AnalysisResultSchema = z.object({
  requirements: z.array(RequirementSchema),
  missingDecisions: z.array(MissingDecisionSchema),
});

export type Requirement = z.infer<typeof RequirementSchema>;
export type MissingDecision = z.infer<typeof MissingDecisionSchema>;
export type AnalysisResult = z.infer<typeof AnalysisResultSchema>;