export type RiskLevel =
    | "low"
    | "medium"
    | "high"
    | "critical";

export type Severity = RiskLevel | "info";

export type ReviewRequest = {
    version: string;
    releaseNotes: string;
    codeChanges: string;
    testResults: string;
    knownIssues: string;
    securityConcerns: string;
};

export type Finding = {
    category: string;
    severity: Severity;
    description: string;
};

export type ReviewResponse = {
    riskLevel: RiskLevel;
    summary: string;
    findings: Finding[];
    recommendations: string[];
    missingInformation: string[];
};

export type AIReviewResult = {
    success: true;
    data: ReviewResponse;
    metadata: {
        provider: string;
        generatedAt: string;
        advisoryOnly: boolean;
    };
};