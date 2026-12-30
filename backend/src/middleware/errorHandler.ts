import type {
    Request,
    Response,
    NextFunction,
} from "express";

import OpenAI from "openai";

export function errorHandler(
    error: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) {
    console.error(
        error instanceof Error
            ? error.name
            : "Unknown error"
    );

    if (error instanceof OpenAI.APIError) {
        const status = error.status;

        res.status(status === 429 ? 429 : 502).json({
            success: false,
            message:
                status === 429
                    ? "AI service rate limit reached. Try again later."
                    : "Unable to complete AI analysis.",
        });

        return;
    }

    res.status(500).json({
        success: false,
        message: "An unexpected server error occurred.",
    });
}