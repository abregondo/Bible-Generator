import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: "AIzaSyBsRck8DYOpx6awMCkMUe4bgMOtakGqv98" });

export async function askAi(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt, 
    config: {
      systemInstruction: "You are a Bible generator.",
    },
  });
  return response.text;
}
