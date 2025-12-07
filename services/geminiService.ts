import { GoogleGenAI, Type } from "@google/genai";
import { CVData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEnhancedCV = async (currentData: CVData, rawInput?: string): Promise<CVData> => {
  const model = "gemini-2.5-flash";

  const schema = {
    type: Type.OBJECT,
    properties: {
      fullName: { type: Type.STRING },
      title: { type: Type.STRING },
      contactInfo: {
        type: Type.OBJECT,
        properties: {
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          location: { type: Type.STRING },
          linkedin: { type: Type.STRING },
          website: { type: Type.STRING },
        },
        required: ["email", "phone", "location"]
      },
      summary: { type: Type.STRING },
      skills: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      experience: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            company: { type: Type.STRING },
            role: { type: Type.STRING },
            duration: { type: Type.STRING },
            highlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["company", "role", "duration", "highlights"]
        }
      },
      education: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            institution: { type: Type.STRING },
            degree: { type: Type.STRING },
            year: { type: Type.STRING }
          },
          required: ["institution", "degree", "year"]
        }
      }
    },
    required: ["fullName", "title", "contactInfo", "summary", "skills", "experience", "education"]
  };

  const prompt = `
    You are an executive resume writer for top-tier companies (Google, McKinsey, Goldman Sachs).
    Your goal is to transform the input data into a highly professional, ATS-optimized CV.

    CRITICAL INSTRUCTIONS:
    1. **Tone:** Use strict, formal, and action-oriented language. Avoid buzzwords; focus on impact.
    2. **Summary:** Write a powerful 2-3 sentence executive summary.
    3. **Experience:** 
       - Start every bullet point with a strong power verb (e.g., Orchestrated, Spearheaded, engineered).
       - QUANTIFY results whenever possible (e.g., "increased efficiency by 20%", "managed $5M budget").
    4. **Skills:** Group relevant hard skills.
    5. **Correction:** Fix all typos and grammar errors strictly.

    Input Data:
    ${JSON.stringify(currentData)}

    ${rawInput ? `Additional Instructions/Raw Input: ${rawInput}` : ''}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.2, // Lower temperature for more deterministic, professional output
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response from AI");
    }

    return JSON.parse(jsonText) as CVData;
  } catch (error) {
    console.error("Error generating CV:", error);
    throw error;
  }
};