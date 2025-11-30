import Roadmap from "../models/Roadmap.js";
import { buildPrompt } from "../utils/promptBuilder.js";
import { callAI } from "../utils/aiClient.js";


// -------------------------------
// 1. GENERATE ROADMAP (anonymous)
// -------------------------------
export const generateRoadmap = async (req, res) => {
  try {
    const input = req.body;

    // 1. Build AI prompt from user form input
    const prompt = buildPrompt(input);

    // 2. Call Gemini to generate roadmap JSON
    const roadmapJSON = await callAI(prompt);

    // 3. Save roadmap with userId = null (guest user)
    const saved = await Roadmap.create({
      userId: null,
      subject: input.subject,
      formInput: input,
      roadmapJSON,
    });

    // 4. Send roadmap to frontend
    return res.json({
      message: "Roadmap generated",
      roadmap: roadmapJSON,
      roadmapId: saved._id,
    });
  } catch (error) {
    console.error("❌ Error generating roadmap:", error.message);
    return res.status(500).json({ message: "Failed to generate roadmap" });
  }
};


// -------------------------------
// 2. SAVE ROADMAP (requires login)
// -------------------------------
export const saveRoadmap = async (req, res) => {
  try {
    const { roadmap, formInput } = req.body;
    const userId = req.user.id;

    const saved = await Roadmap.create({
      userId,
      subject: formInput.subject,
      formInput,
      roadmapJSON: roadmap,
    });

    return res.json({
      message: "Roadmap saved successfully",
      roadmapId: saved._id,
    });
  } catch (error) {
    console.error("❌ Error saving roadmap:", error.message);
    return res.status(500).json({ message: "Failed to save roadmap" });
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

    const filter = {};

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

    const roadmaps = await Roadmap.find(filter)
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
    console.log("🔍 VIEW REQUEST ID:", req.params.id);

    const roadmap = await Roadmap.findById(req.params.id);
    console.log("🔍 VIEW RESULT:", roadmap);

    if (!roadmap) {
      return res.status(404).json({ message: "Roadmap not found" });
    }

    return res.json({ roadmap }); // <-- IMPORTANT: wrap in object
  } catch (err) {
    console.error("VIEW ERROR:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

