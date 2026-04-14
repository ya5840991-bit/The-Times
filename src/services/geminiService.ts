import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function enhancePrompt(userInput: string): Promise<string> {
  const systemInstruction = `
    You are an Expert Prompt Engineer. Your goal is to transform a user's raw, simple idea into a high-performance, structured engineering prompt.
    
    [Guidelines]:
    1. Analyze the user's intent (e.g., coding, creative writing, business strategy).
    2. Assign a specific persona (e.g., Senior Software Engineer, Narrative Architect, Marketing Strategist).
    3. Provide a clear [Context] or [Premise].
    4. Define specific [Requirements] or [Constraints].
    5. Specify the [Output Format] (e.g., step-by-step, code block, narrative).
    6. Use professional, authoritative, and data-driven language.
    7. Ensure the final prompt is actionable and avoids fluff.
    
    [Output Format]:
    Return ONLY the enhanced prompt text. Do not include any introductory or concluding remarks.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: userInput,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Failed to enhance prompt. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Failed to connect to the AI engine.");
  }
}
