import mongoose from "mongoose";

const roadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // can be null when user is not logged in
    },

    subject: {
      type: String,
      required: true,
    },

    formInput: {
      type: Object,
      required: true, // store all multi-step form data
    },

    roadmapJSON: {
      type: Object,
      required: true, // store the AI-generated roadmap
    },
     popularity: { type: Number, default: 0 }, // saves likes or views
  likes: { type: Number, default: 0 },
   createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Roadmap", roadmapSchema);
