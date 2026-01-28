
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { PlantAnalysis } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzePlantImage = async (base64Image: string): Promise<PlantAnalysis> => {
  if (!API_KEY) {
    throw new Error("API_KEY_MISSING");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const prompt = `तुम्ही एक तज्ञ कृषी शास्त्रज्ञ आहात. या पानाचा फोटो तपासा आणि खालील माहिती फक्त मराठीत द्या:
  १. वनस्पतीचे आरोग्य (निरोगी / आजारी)
  २. रोगाचे नाव (जर निरोगी असेल तर 'काही नाही' लिहा)
  ३. रोगाची अवस्था (सुरवातीची / मध्यम / गंभीर / लागू नाही)
  ४. उपचार आणि प्रतिबंधात्मक उपाय (सविस्तर पायऱ्या)

  कृपया उत्तर JSON फॉरमॅटमध्ये द्या.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            healthStatus: { type: Type.STRING, description: "Health status of the plant in Marathi" },
            diseaseName: { type: Type.STRING, description: "Name of the disease in Marathi" },
            severity: { type: Type.STRING, description: "Severity level in Marathi" },
            treatment: { type: Type.STRING, description: "Detailed treatment steps in Marathi" }
          },
          required: ["healthStatus", "diseaseName", "severity", "treatment"]
        }
      }
    });

    const text = response.text || "{}";
    return JSON.parse(text) as PlantAnalysis;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
