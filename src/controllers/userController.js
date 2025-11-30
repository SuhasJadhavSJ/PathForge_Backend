import Roadmap from "../models/Roadmap.js";
import User from "../models/User.js"
export const getUserRoadmaps = async (req, res) => {
  try {
    const userId = req.user.id;

    const roadmaps = await Roadmap.find({ userId }).sort({ createdAt: -1 });

    res.json({ roadmaps });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch roadmaps" });
  }
};


export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json(user);
  } catch (error) {
    console.error("Profile error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

