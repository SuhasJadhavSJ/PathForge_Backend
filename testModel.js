import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function testAI() {
  try {
    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: "Return a JSON object with a status field set to success.",

      config: {
        responseMimeType: "application/json",
      },
    });

    console.log(response.text);

  } catch (error) {
    console.error("AI Test Failed:", error.message);
    process.exitCode = 1;
  }
}

testAI();