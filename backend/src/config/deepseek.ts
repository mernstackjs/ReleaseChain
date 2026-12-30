import "dotenv/config";
import OpenAI from "openai";

if (!process.env.DEEPSEEK_API_KEY) {
    throw new Error("DEEPSEEK_API_KEY is missing");
}

export const deepseek = new OpenAI({
    apiKey: process.env.DEEPSEEK_API_KEY,
    baseURL: process.env.DEEPSEEK_BASE_URL
        || "https://api.deepseek.com",
    timeout: 60000,
    maxRetries: 1,
});

export const AI_MODEL =
    process.env.DEEPSEEK_MODEL || "deepseek-chat";