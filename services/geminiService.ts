import { GoogleGenAI } from "@google/genai";
import { AI_TOOLS } from "../constants";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAIResponse = async (toolId: string, userInput: string): Promise<string> => {
  try {
    const tool = AI_TOOLS.find(t => t.id === toolId);
    if (!tool) throw new Error("Tool not found");

    const prompt = `
      System Instruction: ${tool.systemPrompt}
      
      User Input: ${userInput}
      
      Output Language: Urdu
      Output Format: Clean, formatted text (Markdown supported). Do not add English explanations unless necessary for medical terms.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "معذرت، کوئی جواب موصول نہیں ہوا۔ براہ کرم دوبارہ کوشش کریں۔";
  } catch (error) {
    console.error("AI Error:", error);
    return "معذرت، سسٹم میں کچھ خرابی پیش آ گئی ہے۔ براہ کرم اپنا انٹرنیٹ چیک کریں یا کچھ دیر بعد کوشش کریں۔";
  }
};