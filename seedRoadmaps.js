// server/seedRoadmaps.js (run once)
import mongoose from "mongoose";
import Roadmap from "./src/models/Roadmap.js";

const MONGO = "mongodb://localhost:27017/pathforge"; // change if needed

await mongoose.connect(MONGO);

const samples = [
  {
    subject: "MERN",
    formInput: { subject: "MERN", duration: "3 Months", level: "Beginner" },
    roadmapJSON: { title: "MERN Starter", duration: "3 Months", modules: [{name:"HTML & CSS", duration:"2 weeks", topics:["HTML","CSS"] }] },
    popularity: 120,
    likes: 30,
  },
  {
    subject: "AI / Machine Learning",
    formInput: { subject: "AI / Machine Learning", duration: "6 Months", level: "Intermediate" },
    roadmapJSON: { title: "ML Practical", duration: "6 Months", modules: [{name:"Python & Numpy", duration:"2 weeks"} ] },
    popularity: 200,
    likes: 60,
  },
];

await Roadmap.deleteMany({});
await Roadmap.insertMany(samples);
console.log("Seed done");
process.exit(0);
