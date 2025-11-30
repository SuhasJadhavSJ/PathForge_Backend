import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function callAI(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    // Extract the text (NEW SDK FORMAT)
    const text =
      response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "";

    if (!text) {
      throw new Error("Gemini returned empty response.");
    }

    // Extract clean JSON
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");

    if (jsonStart === -1 || jsonEnd === -1) {
      throw new Error("Gemini returned invalid JSON.");
    }

    return JSON.parse(text.slice(jsonStart, jsonEnd + 1));

  } catch (err) {
    console.error("❌ Gemini API Error:", err);
    throw err;
  }
}
