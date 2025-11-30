import express from "express";
import { getUserRoadmaps,getMyProfile } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/roadmaps", authMiddleware, getUserRoadmaps);
router.get("/me", authMiddleware, getMyProfile);


export default router;
