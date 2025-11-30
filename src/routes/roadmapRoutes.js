import express from "express";
import { generateRoadmap, saveRoadmap, exploreRoadmaps, viewRoadmap } from "../controllers/roadmapController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC — anyone can generate a roadmap
router.post("/generate", generateRoadmap);

// PROTECTED — only logged-in users can save roadmaps
router.post("/save", authMiddleware, saveRoadmap);


router.get("/explore", exploreRoadmaps);

router.get("/view/:id", viewRoadmap);



export default router;
