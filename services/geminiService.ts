import { GoogleGenAI } from "@google/genai";
import { GenerationMode, PokerCard } from "../types";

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

2.  **Catification (Balanced & Subtle):** Weave "neko" themes into the artwork delicately.
    -   *Strategy:* Use abstract cat shapes (ears, paws) as part of the composition's geometry rather than literal costume elements, unless appropriate.
    -   *Abstract Elements:* Incorporate soft, bubble-like paw shapes into the background patterns.
    -   *Silhouettes:* Use stylized cat ear silhouettes as frames or floating bokeh shapes.
    -   *Balance:* These elements should be **subtle textural details**, not the main focus.

3.  **Digital Stickers & Decals (Sparingly):** Decorate empty space with Y2K motifs.
    -   *Motifs:* Tiny stars, pixelated hearts, shiny bubbles, bandaids, and miniature vector cat faces.
    -   *Vibe:* Mimic the look of a Y2K "Purikura" photo booth.
    -   *Placement:* Scatter them loosely to frame the subject. **Do not clutter the face or key details.**

4.  **Glow & Finish:** Apply a strong, diffused "dreamy bloom" effect specifically around the contours of the main subject to separate them from the background. Add decorative sparkles/stars.

The final result should look like a cohesive piece of digital art, not a photo edit.
`;

const MEOWACC_CARD_PROMPT = `
Create a "MEOWACC Parody Trading Card" based on the attached image.
**Task:** Redraw the subject in the Kawaii-Tech Y2K style and frame it inside a collectible trading card interface.

**Visual Style (The Card):**
-   **Frame:** Chunky, glossy, pastel borders (Pink, Lavender, or Mint). Look like early 2000s anime card games (e.g., Sailor Moon, Cardcaptors).
-   **Holographic Effect:** The background of the illustration should look like "foil" or "holo" pattern (prismatic rainbow gradients).
-   **Layout:**
    1.  **Top:** Name Banner (Invent a cute/funny name for the subject based on the image).
    2.  **Center:** The MEOWACC stylized illustration of the subject (fluffy, glowing, vector-art style).
    3.  **Bottom:** A text box containing:
        -   **Stats:** Invent funny RPG stats (e.g., "Cuteness: 9999", "Nap Power: 5 Star", "Sass: ∞").
        -   **Ability:** A short, funny description of a special move (e.g., "Mega Purr: Heals all anxiety within 50ft").

**Subject Stylization (Same as standard MEOWACC):**
-   Turn the subject into a soft, bubbly, high-quality digital illustration.
-   Add cat ears or whiskers if it fits the "cute" vibe, even if the subject is human.
-   Make it look like a high-value "Ultra Rare" collectible.

**Output:** The final image should be the flat 2D graphic of the card itself, filling the frame.
`;

const MEOWACC_SPORTS_PROMPT = `
Create a "MEOWACC Sports Trading Card" based on the attached image.

**CRITICAL INSTRUCTION: MATCH THE ACTUAL SPORT/ACTIVITY.**
1.  **Analyze the image:** Identify the specific sport, activity, or equipment present (e.g., Tennis, Karate, Skateboarding, Gaming, or just sitting).
2.  **Theme the card around THIS activity.** Do not force a generic "running/jersey" theme if the subject is doing something specific.

**1. The Subject (Stylized Enhancement):**
   - **Identity:** Keep the subject's face, hair, and breed strictly recognizable.
   - **Gear Preservation:** If they are holding a racket, bat, controller, or wearing a Gi/Helmet, **KEEP IT**.
   - **Stylization:** Render the subject and their *existing gear* in the "Meowacc" style (Glossy, 3D Vector, Kawaii). Make the equipment look high-tech or cute.
   - **Fallback:** *Only* if no specific sport is visible, dress them in a cute, glossy team jersey.

**2. The Action (Epic-ify):**
   - **Pose:** Use the **current pose** from the image as the foundation.
   - **Enhance:** Make the pose feel more "impactful" by adding speed lines, energy auras, or "whoosh" effects around their movement.
   - **Vibe:** Like a "Super Rare" holographic card pull.

**3. Card Design:**
   - **Background:** An explosive, high-energy version of the *relevant* environment (e.g., if tennis -> Neon Tennis Court; if swimming -> Cyber Pool).
   - **Overlays:** Sports card typography (Stats, Team Name, "ROOKIE" stamp).

**Output:** A vertical, high-energy sports trading card image.
`;

const MEOWACC_POSTER_PROMPT = `
Create a "Hype Athlete Poster" in the MEOWACC Style based on the attached image.

**CRITICAL: PRESERVE THE SUBJECT AND POSE.**
- You must NOT generate a random character. Use the exact person/pet in the image.
- **Do NOT change the pose.** If they are sitting, they stay sitting. If they are holding something, they keep holding it.
- **Goal:** Make the *existing* photo look like a high-budget digital art poster, not a completely new drawing.

**1. The Style (Digital Art Polish):**
- **Medium:** Treat this as a high-end "Paint Over". Keep the original structure but smooth out the textures to look like vector art/glossy 3D.
- **Face/Features:** Keep facial features strict. Do not anime-ify the face too much. Just smooth the skin and brighten the eyes.
- **Lighting:** Add dramatic "Hero Lighting" (rim lights, backlighting) to separate the subject from the background.

**2. Poster Elements:**
- **Background:** Replace the background with a dramatic, atmospheric scene (Stadium lights, smoke, confetti, or abstract rays of light).
- **Typography:** Add dynamic, large text behind or around the subject.
    - **Allowed Words:** "MVP", "LEGEND", "ICON", "THE GOAT", or the name of the sport (e.g. "TENNIS", "GAMING").
    - **FORBIDDEN:** Do NOT use the word "Senior".

**3. The Vibe:**
-   Epic, Cool, Glossy.
-   Like a magazine cover or a video game cover art.

**Output:** A vertical digital poster design.
`;

const generatePokerPrompt = (card: PokerCard) => {
  // Define distinct vibes for each suit to prevent repetitive "static" looking sets
  const suitConfigs = {
    'Hearts': {
      vibe: 'Warm, Loving, Pink & Red Pastels. The character should look sweet, cozy, or romantic.',
      action: 'Holding a heart pillow, blowing a kiss, or hugging a plushie.',
      decor: 'Floating hearts, soft clouds, ribbons.'
    },
    'Diamonds': {
      vibe: 'Luxurious, Sparkly, Icy Blue & White. The character should look fancy, expensive, or elegant.',
      action: 'Posing with jewelry, sitting on a crystal, or adjusting a crown.',
      decor: 'Sparkles, diamond shapes, geometric prisms.'
    },
    'Clubs': {
      vibe: 'Playful, Natural, Mint Green & Cream. The character should look energetic, lucky, or mischievous.',
      action: 'Playing with a ball, chasing a butterfly, or rolling on the floor.',
      decor: 'Clovers, leaves, bubbles, soft grass textures.'
    },
    'Spades': {
      vibe: 'Cool, Edgy, Lavender & Purple. The character should look mysterious, powerful, or confident.',
      action: 'Wearing cool sunglasses, casting a magic spell, or jumping dynamically.',
      decor: 'Stars, moons, lightning bolts, spade silhouettes.'
    }
  };

  const config = suitConfigs[card.suit];
  let specificScene = "";

  // Differentiate by Rank
  if (card.rank === 'A') {
    specificScene = `
      **ACE SPECIAL:** The subject is bursting out of a giant, glossy 3D ${card.suit} symbol. 
      This is the power card. The pose must be extremely dynamic and centered.
    `;
  } else if (['K', 'Q', 'J'].includes(card.rank)) {
    const title = card.rank === 'K' ? 'King' : card.rank === 'Q' ? 'Queen' : 'Prince/Jester';
    specificScene = `
      **ROYALTY (${title}):** The subject is dressed in a cute Y2K-style royal costume (Crown, Cape, Scepter) matching the ${card.suit} theme.
      They are posing majestically, perhaps sitting on a cute throne or standing tall.
    `;
  } else {
    specificScene = `
      **NUMBER CARD (${card.rank}):** 
      The subject is performing the following action: ${config.action}.
      They are surrounded by **${card.rank}** floating ${card.suit} symbols. 
      Do NOT just paste the symbols in a grid. Incorporate them into the scene (e.g., the subject is juggling them, sleeping on them, or they are bubbles).
    `;
  }

  return `
    **TASK:** Create a digital illustration of a Poker Playing Card: **${card.rank} of ${card.suit}**.
    
    **REFERENCE INSTRUCTION (CRITICAL):**
    Use the subject from the attached image as the character, **BUT YOU MUST REDRAW THEM IN A NEW POSE**.
    - Do NOT just filter the original photo. 
    - Do NOT use the exact same composition as the reference.
    - Transform the subject into the "MEOWACC" art style (Vector, Kawaii, Glossy).
    
    **CARD THEME (${card.suit}):**
    - **Vibe:** ${config.vibe}
    - **Decor:** ${config.decor}
    
    **SCENE DESCRIPTION:**
    ${specificScene}
    
    **FORMAT:**
    - Vertical Poker Card aspect ratio.
    - Background: Clean, light cream/white card stock texture with subtle watermark patterns.
    - **Indices:** Clearly draw "${card.rank}" and the "${card.suit}" symbol in the top-left and bottom-right corners.
  `;
};

export const generateMeowaccImage = async (
  base64Image: string, 
  mimeType: string = 'image/jpeg', 
  mode: GenerationMode = 'standard',
  pokerCardDetails?: PokerCard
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
    } else if (mode === 'poster') {
      selectedPrompt = MEOWACC_POSTER_PROMPT;
    } else if (mode === 'poker' && pokerCardDetails) {
      selectedPrompt = generatePokerPrompt(pokerCardDetails);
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