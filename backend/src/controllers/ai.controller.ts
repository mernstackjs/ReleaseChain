import type {
    Request,
    Response,
    NextFunction,
} from "express";

import {
    reviewRequestSchema,
} from "../schemas/ai.schema.js";

import {
    analyzeRelease,
} from "../services/ai.service.js";

export async function reviewRelease(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const result = reviewRequestSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json({
            success: false,
            message: "Invalid release information.",
            errors: result.error.flatten(),
        });

        return;
    }

    try {
        const analysis = await analyzeRelease(result.data);

        res.status(200).json({
            success: true,
            data: analysis,
            metadata: {
                provider: "DeepSeek",
                generatedAt: new Date().toISOString(),
                advisoryOnly: true,
            },
        });
    } catch (error) {
        next(error);
    }
}