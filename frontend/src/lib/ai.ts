import type {
    ReviewRequest,
    AIReviewResult,
} from "../types/ai";

const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://127.0.0.1:4000/api";

export async function analyzeRelease(
    input: ReviewRequest
): Promise<AIReviewResult> {
    const response = await fetch(
        `${API_URL}/ai/review`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(input),
            signal: AbortSignal.timeout(150000),
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "AI analysis failed."
        );
    }

    return result;
}