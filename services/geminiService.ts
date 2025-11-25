import { GoogleGenAI, Type, Schema } from "@google/genai";
import { MatchResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    userZodiac: {
      type: Type.STRING,
      description: "The zodiac sign of the user based on their birth date (in Indonesian).",
    },
    matches: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          rank: {
            type: Type.INTEGER,
            description: "The rank of the match (1, 2, or 3).",
          },
          matchTitle: {
            type: Type.STRING,
            description: "A creative, short title for the match (e.g., 'Virgo Penyayang', 'Leo Setia').",
          },
          matchZodiac: {
            type: Type.STRING,
            description: "The zodiac sign of the match.",
          },
          compatibilityScore: {
             type: Type.STRING,
             description: "Compatibility percentage score (e.g., '98%', '85%').",
          },
          analysis: {
            type: Type.STRING,
            description: "A warm, fun, and insightful explanation of why this match is perfect. Keep it under 200 characters.",
          },
        },
        required: ["rank", "matchTitle", "matchZodiac", "compatibilityScore", "analysis"],
      },
    },
  },
  required: ["userZodiac", "matches"],
};

export const findSoulmate = async (birthDate: string, description: string): Promise<MatchResult> => {
  const prompt = `
    Bertindaklah sebagai ahli astrologi dan pencari jodoh yang menyenangkan dan ceria.
    
    Analisis data pengguna berikut:
    Tanggal Lahir: ${birthDate}
    Deskripsi Diri: "${description}"
    
    Tugas:
    1. Tentukan zodiak pengguna.
    2. Berdasarkan deskripsi kepribadian mereka dan zodiak, carilah 3 (TIGA) kandidat pasangan zodiak terbaik (Rank 1, 2, dan 3).
    3. Untuk setiap kandidat:
       - Tentukan "Rank" (1, 2, atau 3).
       - Buat "Title" unik gabungan Zodiak dan Sifat (misal: "Virgo Penyayang").
       - Tentukan "Compatibility Score" (persentase kecocokan).
       - Berikan alasan singkat (analysis) mengapa mereka cocok.
    
    Gunakan Bahasa Indonesia yang gaul, santai, dan menyenangkan.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.7, 
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response from AI");
    }

    return JSON.parse(resultText) as MatchResult;
  } catch (error) {
    console.error("Error finding soulmate:", error);
    throw error;
  }
};