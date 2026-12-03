import express from "express";

import {
  generateRoadmap,
  saveRoadmap,
  exploreRoadmaps,
  viewRoadmap,
  deleteRoadmap,
} from "../controllers/roadmapController.js";

import {
  updateProgress,
} from "../controllers/progressController.js";

import {
  authMiddleware,
} from "../middleware/authMiddleware.js";

import {
  optionalAuthMiddleware,
} from "../middleware/optionalAuthMiddleware.js";

import {
  generationLimiter,
} from "../middleware/rateLimitMiddleware.js";

import {
  validateGenerationInput,
  validateSaveInput,
} from "../middleware/roadmapValidation.js";

const router = express.Router();

router.post(
  "/generate",
  generationLimiter,
  validateGenerationInput,
  generateRoadmap
);

router.post(
  "/save",
  authMiddleware,
  validateSaveInput,
  saveRoadmap
);

router.get(
  "/explore",
  exploreRoadmaps
);

router.get(
  "/view/:id",
  optionalAuthMiddleware,
  viewRoadmap
);

router.patch(
  "/:id/progress",
  authMiddleware,
  updateProgress
);

router.delete(
  "/:id",
  authMiddleware,
  deleteRoadmap
);

export default router;