import { Router } from "express";
import {
    reviewRelease,
} from "../controllers/ai.controller.js";

const router = Router();

router.post("/review", reviewRelease);

export default router;