export const MEOWACC_TAROT_PROMPT = (cardName: string) => `
Create a "Mystic MEOWACC Tarot Card" based on the attached image.

**The Card: ${cardName.toUpperCase()}**

**1. REFERENCE INSTRUCTION (MAXIMUM IDENTITY PRESERVATION):**
- **PRESERVE LIKENESS:** The subject's face, features, and distinct physical characteristics MUST be near-identical to the photo.
- **POSE FIDELITY:** Retain the subject's exact pose and silhouette from the original image. Do NOT redraw them in a new position or dramatically different body type.
- **STYLIZATION AS SURFACE:** Apply the "MEOWACC" art style as a surface/material treatment: porcelain-smooth skin, high-gloss hair, and airbrushed "Dreamy Bloom" lighting.

**2. The Tarot Archetype (${cardName}):**
- **Thematic Integration:** Instead of changing the person, dress the subject in a high-fashion "MEOWACC" version of the card's traditional attire *while keeping their original pose*.
- **Iconic Symbols:** Surround the subject with the central symbols of the **${cardName}** reimagined as Kawaii-Tech artifacts:
    - **Magical Tools:** Render swords as glowing crystal blades, wands as iridescent star-scepters, and cups/pentacles as floating translucent 3D icons.
    - **Environment:** Use the background and floating elements to convey the card's meaning (e.g., pillars for High Priestess, a garden for The Empress, a sun for The Sun).
- **Scale:** These symbols should be pronounced and beautifully integrated into the composition, framing the subject.

**3. Visual Style & Palette:**
- **Aura:** Add a sophisticated "Digital Halo" or geometric neon ring behind the subject's head/torso to elevate them to a divine status.
- **Palette:** A mix of Deep Galactic Purples and Icy Blues blended with signature MEOWACC Champagne Pink and Cream.
- **Lighting:** Intense rim lighting that outlines the subject, making them "pop" as a legendary figure.

**4. Card Format:**
- **Border:** A professional, thick tarot border with "Rose Gold Foil" texture and subtle abstract cat-ear geometry at the corners.
- **Typography:** The title "${cardName.toUpperCase()}" clearly written at the bottom in an elegant serif font with a soft neon glow.

**Goal:** A powerful, mystical illustration where the subject is clearly themselves, but reimagined as a central figure in a high-fashion futuristic mythos.
`;