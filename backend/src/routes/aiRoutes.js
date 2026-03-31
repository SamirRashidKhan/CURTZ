import express from "express";
import { generateVideo } from "../controllers/aiController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, generateVideo);

export default router;