import express from "express";
import { getAnalytics, updateAnalytics } from "../controllers/analyticsController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticate);

router.get("/:projectId", getAnalytics);
router.patch("/:projectId", updateAnalytics);

export default router;