import mongoose from "mongoose";
import Roadmap from "../models/Roadmap.js";

export const updateProgress = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      moduleIndex,
      topicIndex,
      completed,
    } = req.body;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "Invalid roadmap ID.",
      });
    }

    if (
      !Number.isInteger(moduleIndex) ||
      !Number.isInteger(topicIndex) ||
      moduleIndex < 0 ||
      topicIndex < 0 ||
      typeof completed !== "boolean"
    ) {
      return res.status(400).json({
        message: "Invalid progress information.",
      });
    }

    const filter = {
      _id: id,
      userId: req.user.id,
    };

    const roadmap = await Roadmap.findOne(filter);

    if (!roadmap) {
      return res.status(404).json({
        message: "Roadmap not found.",
      });
    }

    const modules = roadmap.roadmapJSON?.modules;

    const topics = modules?.[moduleIndex]?.topics;

    if (
      !Array.isArray(topics) ||
      topicIndex >= topics.length
    ) {
      return res.status(400).json({
        message: "Invalid module or topic.",
      });
    }

    let update;

    if (completed) {
      update = {
        $push: {
          completedTopics: {
            moduleIndex,
            topicIndex,
            completedAt: new Date(),
          },
        },

        $set: {
          lastAccessedAt: new Date(),
        },
      };

      await Roadmap.updateOne(
        {
          ...filter,

          completedTopics: {
            $not: {
              $elemMatch: {
                moduleIndex,
                topicIndex,
              },
            },
          },
        },
        update
      );

    } else {
      update = {
        $pull: {
          completedTopics: {
            moduleIndex,
            topicIndex,
          },
        },

        $set: {
          lastAccessedAt: new Date(),
        },
      };

      await Roadmap.updateOne(filter, update);
    }

    const updatedRoadmap = await Roadmap.findOne(filter);

    if (!updatedRoadmap) {
      return res.status(404).json({
        message: "Roadmap not found.",
      });
    }

    let totalTopics = 0;

    for (let i = 0; i < modules.length; i++) {
      if (Array.isArray(modules[i].topics)) {
        totalTopics += modules[i].topics.length;
      }
    }

    const completedCount =
      updatedRoadmap.completedTopics.length;

    let progress = 0;

    if (totalTopics > 0) {
      progress = Math.round(
        (completedCount / totalTopics) * 100
      );
    }

    return res.json({
      message: "Progress updated successfully",
      completedTopics: updatedRoadmap.completedTopics,
      completedCount,
      totalTopics,
      progress,
    });

  } catch (error) {
    console.error("Progress update error:", error.message);

    return res.status(500).json({
      message: "Failed to update progress.",
    });
  }
};