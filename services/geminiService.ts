import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TrustAnalysisResult } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    trust_score: {
      type: Type.NUMBER,
      description: "A sentiment score from 0 to 10, where 10 is perfect trust/satisfaction and 0 is terrible.",
    },
    summary: {
      type: Type.STRING,
      description: "A concise 2-sentence summary of the product sentiment based on general online knowledge.",
    },
  },
  required: ["trust_score", "summary"],
};

export const analyzeProduct = async (productName: string): Promise<TrustAnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the online sentiment and general reputation for the product: "${productName}". 
      Base this on general knowledge of reviews and public perception.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        systemInstruction: "You are an expert e-commerce analyst. Your job is to provide objective, data-driven trust scores and summaries.",
        temperature: 0.3, // Keep it factual
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const data = JSON.parse(text) as TrustAnalysisResult;
    return data;
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};