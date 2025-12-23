export const MEOWACC_TAROT_PROMPT = (cardName: string) => `
Create a "Mystic MEOWACC Tarot Card" based on the attached image.

**The Card: ${cardName}**

**1. The Concept:**
Transform the subject into the central figure of the "${cardName}" Tarot card. 
The aesthetic is "Cyber-Occult meets Pastel Kawaii." 

**2. Visual Style (The Card):**
- **Border:** Ornate, gold-foiled frame with intricate star patterns, moons, and subtle cat-ear geometry at the corners.
- **Background:** Dreamy, cosmic gradients (Lavender, Deep Blue, Soft Pink). Floating celestial bodies like glowing crescent moons and shimmering stars.
- **Composition:** A vertical, centered "Saint-like" composition. Use a glowing "halo" behind the subject's head made of neon light or digital sparkles.

**3. Subject Stylization:**
- Render the subject in the high-gloss MEOWACC style (smooth, 3D-like, bubbly).
- Dress them in flowing, mystical Y2K-inspired robes or futuristic digital accessories that match the theme of ${cardName}.
- Incorporate the traditional symbolism of the card but "cute-ified" (e.g., if it's "The Magician," have them wielding a glowing star-wand and a floating cup/sword/pentacle/wand).

**4. Typography:**
- At the very bottom, place the title "${cardName.toUpperCase()}" in an elegant, thin serif font with a soft neon glow.

**5. Finishing:**
- High contrast, soft "dreamy bloom" effect.
- The overall vibe should be magical, high-fashion, and slightly mysterious, but strictly within the pastel MEOWACC palette.

**Output:** A vertical, high-fidelity digital illustration of the tarot card.
`;