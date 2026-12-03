import Roadmap from "../models/Roadmap.js";
import { buildPrompt } from "../utils/promptBuilder.js";
import { callAI } from "../utils/aiClient.js";
import mongoose from "mongoose";

// -------------------------------
// 1. GENERATE ROADMAP (anonymous)
// -------------------------------
export const generateRoadmap = async (req, res) => {
  try {
    const input = req.body;

    if (
      !input ||
      typeof input.subject !== "string" ||
      !input.subject.trim()
    ) {
      return res.status(400).json({
        message: "A learning domain is required.",
      });
    }

    const prompt = buildPrompt(input);

    const roadmapJSON = await callAI(prompt);

    if (
      !roadmapJSON ||
      typeof roadmapJSON.title !== "string" ||
      !Array.isArray(roadmapJSON.modules) ||
      roadmapJSON.modules.length === 0
    ) {
      return res.status(502).json({
        message: "AI returned an invalid roadmap.",
      });
    }

    return res.status(200).json({
      message: "Roadmap generated successfully",
      roadmap: roadmapJSON,
    });

  } catch (error) {
    console.error("Roadmap generation error:", error.message);

    return res.status(500).json({
      message: "Failed to generate roadmap.",
    });
  }
};


// -------------------------------
// 2. SAVE ROADMAP (requires login)
// -------------------------------
export const saveRoadmap = async (req, res) => {
  try {
    const { roadmap, formInput } = req.body;

    const userId = req.user.id;

    if (
      !roadmap ||
      !formInput ||
      typeof formInput.subject !== "string" ||
      !formInput.subject.trim() ||
      typeof roadmap.title !== "string" ||
      !Array.isArray(roadmap.modules) ||
      roadmap.modules.length === 0
    ) {
      return res.status(400).json({
        message: "Invalid roadmap information.",
      });
    }

    const saved = await Roadmap.create({
      userId,
      subject: formInput.subject.trim(),
      formInput,
      roadmapJSON: roadmap,
      visibility: "private",
      completedTopics: [],
    });

    return res.status(201).json({
      message: "Roadmap saved successfully",
      roadmapId: saved._id,
    });

  } catch (error) {
    console.error("Save roadmap error:", error.message);

    return res.status(500).json({
      message: "Failed to save roadmap.",
    });
  }
};


export const exploreRoadmaps = async (req, res) => {
  try {
    const q = (req.query.q || "").trim();
    const domain = req.query.domain || "";
    const duration = req.query.duration || "";
    const sort = req.query.sort || "popular";
    const page = parseInt(req.query.page || "1", 10);
    const perPage = Math.min(parseInt(req.query.perPage || "9", 10), 50);

    const filter = {
  visibility: "public",
};

    // search in title or topics
    if (q) {
      filter.$or = [
        { "roadmapJSON.title": { $regex: q, $options: "i" } },
        { "roadmapJSON.modules.name": { $regex: q, $options: "i" } },
        { subject: { $regex: q, $options: "i" } },
      ];
    }

    if (domain) {
      filter.subject = domain;
    }

    if (duration) {
      filter["roadmapJSON.duration"] = duration;
    }

    // sorting
    let sortObj = { popularity: -1, createdAt: -1 }; // default
    if (sort === "newest") sortObj = { createdAt: -1 };
    if (sort === "popular") sortObj = { popularity: -1, createdAt: -1 };

    const total = await Roadmap.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / perPage));

    const roadmaps = await Roadmap.find(filter).select(
  "subject roadmapJSON popularity likes createdAt visibility"
)
      .sort(sortObj)
      .skip((page - 1) * perPage)
      .limit(perPage)
      .lean();

    return res.json({ roadmaps, total, totalPages, page });
  } catch (err) {
    console.error("Error exploreRoadmaps:", err);
    return res.status(500).json({ message: "Failed to fetch roadmaps" });
  }
};

export const viewRoadmap = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "Invalid roadmap ID.",
      });
    }

    const roadmap = await Roadmap.findById(id).lean();

    if (!roadmap) {
      return res.status(404).json({
        message: "Roadmap not found.",
      });
    }

    const isOwner =
      req.user?.id &&
      roadmap.userId &&
      String(roadmap.userId) === String(req.user.id);

    const isPublic =
      roadmap.visibility === "public";

    if (!isOwner && !isPublic) {
      return res.status(404).json({
        message: "Roadmap not found.",
      });
    }

    if (!isOwner) {
      delete roadmap.completedTopics;
      delete roadmap.formInput;
      delete roadmap.userId;
      delete roadmap.lastAccessedAt;
    }

    return res.json({
      roadmap,
      isOwner: Boolean(isOwner),
    });

  } catch (error) {
    console.error("View roadmap error:", error.message);

    return res.status(500).json({
      message: "Failed to load roadmap.",
    });
  }
};

export const deleteRoadmap = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "Invalid roadmap ID.",
      });
    }

    const roadmap = await Roadmap.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!roadmap) {
      return res.status(404).json({
        message: "Roadmap not found.",
      });
    }

    return res.status(200).json({
      message: "Roadmap deleted successfully.",
    });

  } catch (error) {
    console.error("Delete roadmap error:", error.message);

    return res.status(500).json({
      message: "Failed to delete roadmap.",
    });
  }
};

