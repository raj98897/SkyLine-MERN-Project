
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generatePropertyInsight = async (propertyTitle: string, propertyType: string, location: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a catchy, 2-sentence investment insight for a ${propertyType} named "${propertyTitle}" located in ${location}, India. Focus on market growth and lifestyle benefits.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text || "No insight available at this time.";
  } catch (error) {
    console.error("Error generating insight:", error);
    return "Market insights currently unavailable. Please contact our experts.";
  }
};
