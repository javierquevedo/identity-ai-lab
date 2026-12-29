import * as z from "zod";

export const ClassificationSchema = z.object({
  domain: z.literal(["authentication", "authorization",
    "federation", "identity_management",
    "session_management", "other"]),
  topic: z.string().nullable(),
  intent: z.literal(["explain", "compare", "generate", "validate", "retrieve", "execute"]).nullable(),
  confidence: z.number().min(0).max(1),
});

export type Classification = z.infer<typeof ClassificationSchema>;
