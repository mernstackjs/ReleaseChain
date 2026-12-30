import { z } from "zod";

export const reviewRequestSchema = z.object({
    version: z.string().trim().min(1).max(100),
    releaseNotes: z.string().trim().min(10).max(5000),
    codeChanges: z.string().max(5000).default(""),
    testResults: z.string().max(5000).default(""),
    knownIssues: z.string().max(3000).default(""),
    securityConcerns: z.string().max(3000).default(""),
});

export const reviewResponseSchema = z.object({
    riskLevel: z.enum(["low", "medium", "high", "critical"]),
    summary: z.string(),
    findings: z.array(
        z.object({
            category: z.string(),
            severity: z.enum(["info", "low", "medium", "high", "critical"]),
            description: z.string(),
        })
    ),
    recommendations: z.array(z.string()),
    missingInformation: z.array(z.string()),
});

export type ReviewRequest =
    z.infer<typeof reviewRequestSchema>;

export type ReviewResponse =
    z.infer<typeof reviewResponseSchema>;