import { PokerCard } from "../../types";

export const generatePokerPrompt = (card: PokerCard) => {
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