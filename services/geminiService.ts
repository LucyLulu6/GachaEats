
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { UserState, MealCombo, Cuisine, Goal, DietType } from "../types";

const API_KEY = process.env.API_KEY || "";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async generateMeal(userState: UserState): Promise<MealCombo> {
    const prompt = `
      Act as a nutritionist and gacha meal designer for a college student.
      Generate a balanced meal combo (Protein, Veg, Carb, and an optional item like soup/fruit) based on these constraints:
      
      SAFETY CONSTRAINTS (MANDATORY):
      - Allergens to avoid: ${userState.safety.allergens.join(', ') || 'None'}
      - No Pork: ${userState.safety.noPork}
      - No Alcohol: ${userState.safety.noAlcohol}
      - Diet Type: ${userState.safety.diet}
      
      PREFERENCES:
      - Fitness Goal: ${userState.goal}
      - Today's Flavor: ${userState.todayFlavor.cuisine}
      - Taste Profile: ${userState.todayFlavor.taste.join(', ')}
      - Cooking Preferences: ${userState.todayFlavor.cooking.join(', ')}
      
      Respond with a creative meal that feels like a "Gacha Drop". Ensure the items have distinct names and interesting categories.
    `;

    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  label: { type: Type.STRING },
                  imagePrompt: { type: Type.STRING },
                  ingredients: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["name", "category", "label", "imagePrompt", "ingredients"]
              }
            },
            safetyBanner: {
              type: Type.OBJECT,
              properties: {
                matches: { type: Type.BOOLEAN },
                mayContain: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["matches", "mayContain"]
            },
            explanation: { type: Type.STRING }
          },
          required: ["title", "items", "safetyBanner", "explanation"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return {
      ...data,
      id: Math.random().toString(36).substr(2, 9)
    } as MealCombo;
  }

  async generateFoodImage(prompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: `Cute pixel art of a single dish: ${prompt}. Style: Creamy pastel palette, low saturation, isometric view, white background, thick pixel outlines, game asset feel.`,
    });

    for (const candidate of response.candidates) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return ""; 
  }
}

export const geminiService = new GeminiService();
