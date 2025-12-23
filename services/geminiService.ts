
import { GoogleGenAI } from "@google/genai";
import { GenerationMode, PokerCard } from "../types";
import { 
  MEOWACC_PROMPT, 
  MEOWACC_CARD_PROMPT, 
  MEOWACC_SPORTS_PROMPT, 
  MEOWACC_SPORTS_PRO_PROMPT,
  MEOWACC_FIFA_PROMPT,
  MEOWACC_POSTER_PROMPT,
  MEOWACC_ENSEMBLE_PROMPT,
  MEOWACC_COMIC_PROMPT,
  MEOWACC_TAROT_PROMPT,
  MEOWACC_MEOWD_PROMPT,
  generatePokerPrompt 
} from "./prompts";

export const generateMeowaccImage = async (
  base64Image: string, 
  mimeType: string = 'image/jpeg', 
  mode: GenerationMode = 'standard',
  extraData?: any
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-2.5-flash-image for high speed and good style transfer
    const model = 'gemini-2.5-flash-image';

    let selectedPrompt = MEOWACC_PROMPT;
    
    if (mode === 'card') {
      selectedPrompt = MEOWACC_CARD_PROMPT;
    } else if (mode === 'sports') {
      selectedPrompt = MEOWACC_SPORTS_PROMPT;
    } else if (mode === 'sports_pro') {
      selectedPrompt = MEOWACC_SPORTS_PRO_PROMPT;
    } else if (mode === 'fifa') {
      selectedPrompt = MEOWACC_FIFA_PROMPT;
    } else if (mode === 'poster') {
      selectedPrompt = MEOWACC_POSTER_PROMPT;
    } else if (mode === 'ensemble') {
      selectedPrompt = MEOWACC_ENSEMBLE_PROMPT;
    } else if (mode === 'comic') {
      selectedPrompt = MEOWACC_COMIC_PROMPT;
    } else if (mode === 'tarot') {
      selectedPrompt = MEOWACC_TAROT_PROMPT(extraData as string);
    } else if (mode === 'meowd') {
      selectedPrompt = MEOWACC_MEOWD_PROMPT;
    } else if ((mode === 'poker' || mode === 'poker_single') && extraData) {
      selectedPrompt = generatePokerPrompt(extraData as PokerCard);
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: selectedPrompt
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

    throw new Error("No image generated.");
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
