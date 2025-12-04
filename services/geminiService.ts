
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 

// Initialize only if key exists, otherwise we'll handle gracefully in UI
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const sendMessageToGemini = async (
  message: string, 
  context: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []
): Promise<string> => {
  
  if (!ai) {
    return "API Key is missing. Please check your configuration.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Construct the full prompt context
    const systemInstruction = `
      You are Pulim AI, an expert financial assistant for the Uzbek market.
      Current User Context: ${context}
      Currency: UZS (Uzbek Soum).
      Tone: Professional, concise, encouraging, and helpful.
      Capabilities: Budgeting, tax advice (Uzbekistan Tax Code), business analytics, and saving strategies.
      
      If the user asks about recent transactions, assume the mock data provided in context is real.
      Keep answers short (under 100 words) unless asked for a detailed report.
      Format money as "1,000,000 UZS".
    `;

    const chat = ai.chats.create({
        model: model,
        config: {
            systemInstruction: systemInstruction,
        },
        history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I couldn't generate a response.";

  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I'm having trouble connecting to the financial brain right now.";
  }
};