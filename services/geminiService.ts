import { GoogleGenAI } from "@google/genai";

const MEOWACC_PROMPT = `
Reimagine the attached image completely in the "MEOWACC Style". 
Transform the image into this specific aesthetic:

MEOWACC style is a playful, kawaii-tech visual language that blends pastel Y2K internet aesthetics with cozy cat-themed charm and modern AI polish.
It feels like early-2000s web culture reborn through soft gradients, bubbly typography, and expressive neko energy.

Visuals in MEOWACC style are:
- Cute but not childish
- Nostalgic but digitally clean
- Whimsical, friendly, and emotionally warm

Expect pastel color palettes (pinks, blues, lavenders, creams), rounded shapes, soft glow effects, and subtle sparkles or stickers.
Cat motifs—ears, paws, whiskers, beans, and sleepy or mischievous expressions—appear as recurring visual accents rather than literal mascots.

The overall mood is comfort meets creativity: like browsing a cozy internet shop at midnight.

Instructions:
1. Keep the main subject and composition of the original image but completely redraw/render it in the MEOWACC style described above.
2. Apply soft pastel colors (pinks, lavenders, blues).
3. Add soft glows, bubbly shapes, and "neko" accents (ears, sparkles) where appropriate.
4. Ensure the result looks like a high-quality digital art piece in this specific style.
`;

export const generateMeowaccImage = async (base64Image: string, mimeType: string = 'image/jpeg'): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-2.5-flash-image as it supports image editing/transformation well
    const model = 'gemini-2.5-flash-image';

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: MEOWACC_PROMPT
          },
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          }
        ]
      }
    });

    // Extract the image from the response
    if (response.candidates && response.candidates.length > 0) {
      const content = response.candidates[0].content;
      if (content && content.parts) {
        for (const part of content.parts) {
          if (part.inlineData && part.inlineData.data) {
             return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          }
        }
      }
    }

    throw new Error("No image generated in the response. The model might have returned text instead.");
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
