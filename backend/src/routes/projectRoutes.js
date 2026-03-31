import express from "express";
import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authenticate);

router.route("/").get(getProjects).post(createProject);
router.route("/:id").get(getProject).put(updateProject).patch(updateProject).delete(deleteProject);

export default router;