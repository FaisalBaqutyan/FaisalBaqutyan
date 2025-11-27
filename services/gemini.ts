import { GoogleGenAI } from "@google/genai";

// Initialize the API client
// Note: In a real production app, ensure your API key is secured via a backend proxy
// or strict referrer restrictions if using client-side.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBio = async (keywords: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Please configure process.env.API_KEY to use AI features.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a professional and artistic 'About Me' bio for a photographer named Faisal. 
      Tone: Professional, inspiring, and slightly poetic.
      Keywords/Themes to include: ${keywords}.
      Length: About 2 paragraphs.`,
    });
    return response.text || "Could not generate bio.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating content. Please try again.";
  }
};

export const generatePhotoDescription = async (title: string, category: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, evocative caption (1-2 sentences) for a photograph titled "${title}" in the category "${category}".`,
    });
    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating caption.";
  }
};