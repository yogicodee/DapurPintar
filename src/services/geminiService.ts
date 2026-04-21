import { GoogleGenAI, Type } from "@google/genai";
import { MenuPreferences, MenuPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateMenuPlan(prefs: MenuPreferences): Promise<MenuPlan> {
  const prompt = `Hasilkan rencana menu makan untuk ${prefs.duration} hari, untuk ${prefs.servings} orang. 
  Preferensi diet: ${prefs.diet || 'Tidak ada'}. 
  Budget: ${prefs.budget}. 
  Jangan sertakan bahan ini: ${prefs.exclusions.join(', ') || 'Tidak ada'}.
  Sertakan Sarapan, Makan Siang, dan Makan Malam untuk setiap hari.
  Sertakan daftar belanja yang dikategorikan (misalnya: Protein, Sayuran, Bumbu, dll).
  Tanggapi dalam Bahasa Indonesia.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        required: ["days", "shoppingList"],
        properties: {
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["day", "meals"],
              properties: {
                day: { type: Type.STRING, description: "Nama hari" },
                meals: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ["title", "type", "description", "ingredients"],
                    properties: {
                      title: { type: Type.STRING },
                      type: { type: Type.STRING, enum: ["Sarapan", "Makan Siang", "Makan Malam", "Camilan"] },
                      description: { type: Type.STRING },
                      calories: { type: Type.NUMBER },
                      ingredients: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          required: ["name", "amount", "category"],
                          properties: {
                            name: { type: Type.STRING },
                            amount: { type: Type.STRING },
                            category: { type: Type.STRING }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          shoppingList: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              required: ["name", "amount", "category"],
              properties: {
                name: { type: Type.STRING },
                amount: { type: Type.STRING },
                category: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  const plan = JSON.parse(response.text) as MenuPlan;
  
  // Add checked property to shopping list items
  if (plan.shoppingList) {
    plan.shoppingList = plan.shoppingList.map(item => ({ ...item, checked: false }));
  }

  return plan;
}
