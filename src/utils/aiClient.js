import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

import {
  validateRoadmapJSON,
} from "../middleware/roadmapValidation.js";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function callAI(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,

      contents: [
        {
          role: "user",
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],

      config: {
        responseMimeType: "application/json",
        maxOutputTokens: 8192,
      },
    });

    const text = response.text;

    if (!text) {
      throw new Error("Empty AI response.");
    }

    const roadmap = JSON.parse(text);

    if (!validateRoadmapJSON(roadmap)) {
      console.error(
        "AI schema validation failed:",
        validateRoadmapJSON.errors
      );

      throw new Error("Invalid AI roadmap structure.");
    }

    return roadmap;

  } catch (error) {
    console.error("Gemini API error:", error.message);

    throw new Error("Unable to generate roadmap.");
  }
}