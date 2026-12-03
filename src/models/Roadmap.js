import mongoose from "mongoose";

const completedTopicSchema = new mongoose.Schema(
  {
    moduleIndex: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    topicIndex: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isInteger,
    },

    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    _id: false,
  }
);

const roadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    formInput: {
      type: Object,
      required: true,
    },

    roadmapJSON: {
      type: Object,
      required: true,
    },

    visibility: {
      type: String,
      enum: ["public", "private"],
      default: "private",
    },

    completedTopics: {
      type: [completedTopicSchema],
      default: [],
    },

    lastAccessedAt: {
      type: Date,
      default: null,
    },

    popularity: {
      type: Number,
      default: 0,
      min: 0,
    },

    likes: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

roadmapSchema.index({
  userId: 1,
  createdAt: -1,
});

roadmapSchema.index({
  visibility: 1,
  popularity: -1,
  createdAt: -1,
});

export default mongoose.model("Roadmap", roadmapSchema);