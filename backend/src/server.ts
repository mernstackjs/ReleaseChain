import "dotenv/config";

import express from "express";
import cors from "cors";

import aiRoutes from "./routes/ai.routes.js";
import {
    errorHandler,
} from "./middleware/errorHandler.js";

const app = express();

const PORT = Number(process.env.PORT || 4000);

app.use(
    cors({
        origin:
            process.env.FRONTEND_URL ||
            "http://localhost:5173",
    })
);

app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => {
    res.json({
        success: true,
        service: "ReleaseChain AI API",
        status: "running",
    });
});

app.use("/api/ai", aiRoutes);

app.use(errorHandler);

app.listen(PORT, "127.0.0.1", () => {
    console.log(
        `ReleaseChain API running on http://127.0.0.1:${PORT}`
    );
});