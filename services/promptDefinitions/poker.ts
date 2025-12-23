import { PokerCard } from "../../types";

export const generatePokerPrompt = (card: PokerCard) => {
  // Define distinct vibes for each suit to provide thematic consistency
  const suitConfigs = {
    'Hearts': {
      vibe: 'Warm, Loving, Pink & Red Pastels. The atmosphere should be sweet and cozy.',
      decor: 'Floating hearts, soft clouds, delicate ribbons.'
    },
    'Diamonds': {
      vibe: 'Luxurious, Sparkly, Icy Blue & White. The atmosphere should be elegant and high-end.',
      decor: 'Sparkles, diamond shapes, geometric prisms.'
    },
    'Clubs': {
      vibe: 'Playful, Natural, Mint Green & Cream. The atmosphere should be energetic and fresh.',
      decor: 'Clovers, bubbles, soft geometric leaf patterns.'
    },
    'Spades': {
      vibe: 'Cool, Edgy, Lavender & Purple. The atmosphere should be mysterious and confident.',
      decor: 'Stars, crescent moons, subtle lightning bolts, spade silhouettes.'
    }
  };

  const config = suitConfigs[card.suit];
  let overlayDescription = "";

  // Differentiate by Rank while keeping subject central
  if (card.rank === 'A') {
    overlayDescription = `
      **ACE SPECIAL:** The subject is framed by a giant, glowing, glossy 3D ${card.suit} symbol in the background. 
      This is a high-power card. Use intense rim lighting to make the subject pop, but keep their face untouched by the symbol.
    `;
  } else if (['K', 'Q', 'J'].includes(card.rank)) {
    const title = card.rank === 'K' ? 'King' : card.rank === 'Q' ? 'Queen' : 'Prince';
    overlayDescription = `
      **ROYALTY (${title}):** Subtly integrate royal motifs—perhaps a small floating crown above the head or a majestic, semi-transparent cape-like glow behind the subject.
      Maintain the subject's exact facial structure and original pose.
    `;
  } else {
    overlayDescription = `
      **NUMBER CARD (${card.rank}):** 
      Surround the subject with exactly **${card.rank}** floating ${card.suit} symbols. 
      Arrange these symbols artistically as background or foreground "bokeh" elements. They must NOT overlap or obscure the subject's face.
    `;
  }

  return `
    **TASK:** Create a professional digital illustration of a Poker Playing Card: **${card.rank} of ${card.suit}**.
    
    **REFERENCE INSTRUCTION (CRITICAL - MAXIMUM IDENTITY PRESERVATION):**
    Use the subject from the attached image as the central character. 
    - **PRESERVE LIKENESS:** The subject's face, features, and distinct physical characteristics MUST be near-identical to the photo.
    - **POSE FIDELITY:** Retain the subject's exact pose and silhouette. Do NOT redraw them in a new position.
    - **STYLIZATION AS SURFACE:** Apply the "MEOWACC" art style only as a surface/material treatment (porcelain-smooth skin, high-gloss hair, airbrushed lighting). 
    - **NO ANATOMICAL CHANGES:** Do NOT add literal cat ears, cat paws, or tails to the subject. Keep their human or original anatomy perfectly intact.
    
    **CARD THEME (${card.suit}):**
    - **Vibe:** ${config.vibe}
    - **Decor:** ${config.decor} (Use these as abstract geometric motifs in the background).
    
    **CARD SPECIFICS:**
    ${overlayDescription}
    
    **FORMAT & STYLE:**
    - Vertical Poker Card layout with clean white/cream gutters.
    - **Art Style:** High-gloss, 3D-vector hybrid with "Dreamy Bloom" and strong rim lighting.
    - **Indices:** Clearly draw "${card.rank}" and the "${card.suit}" symbol in the corners in an elegant, designer font.
    - **Background:** Soft pastel gradients and abstract geometric patterns that evoke the suit without being literal or busy.

    **Goal:** A high-end, sophisticated collectible card where the subject looks like a stylized version of themselves in a luxury digital universe.
  `;
};