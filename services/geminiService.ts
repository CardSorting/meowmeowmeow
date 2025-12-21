import { GoogleGenAI } from "@google/genai";

const MEOWACC_PROMPT = `
Create a complete artistic reimagining of the attached image in the "MEOWACC Style". 
**IMPORTANT: Do not just filter or color-grade the original. You must totally redraw/render the image as a new piece of digital art.**

**The Style: MEOWACC (Kawaii-Tech Y2K)**
Think of this as a blend of early 2000s glossy vector art, soft 3D rendering, and cozy anime aesthetics.
It should look like a high-quality sticker design or a digital poster from a futuristic, cute internet utopia.

**Visual Rules:**
1.  **Medium:** Digital Illustration. Smooth lines, airbrushed coloring, no photorealistic noise.
2.  **Shapes:** Everything should feel round, soft, and bubbly. 
3.  **Colors:** Highly saturated pastels. Electric Pinks, Icy Blues, Lavender, Cream.
4.  **Lighting:** **Soft, diffused glow (bloom).** The main subject should appear to emit a gentle radiance or be backlit by a soft, heavenly light.
5.  **Backgrounds:** Replace realistic backgrounds with dreamy, abstract Y2K patterns (gradients, clouds, sparkles, floating geometric shapes).

**Transformation Steps:**
1.  **Subject Re-design:** Take the main subject (person, pet, object) and stylize them heavily. 
    -   *People:* Turn into soft, stylized characters (smooth skin, slightly larger eyes, glowing hair).
    -   *Objects:* Make them look like soft toys or glossy 3D icons.
    -   *Pets:* Make them fluffier, rounder, and more expressive.
2.  **Catification (Essential):** Add "neko" elements to the subject or surroundings. 
    -   *Examples:* Cat ear headphones, paw print patterns on clothes, whiskers on cheeks, cat-shaped clouds.
3.  **Glow & Finish:** Apply a strong, diffused "dreamy bloom" effect specifically around the contours of the main subject to separate them from the background. Add decorative sparkles/stars.

The final result should look like a cohesive piece of digital art, not a photo edit.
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