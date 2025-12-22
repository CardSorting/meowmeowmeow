export const MEOWACC_SPORTS_PROMPT = `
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