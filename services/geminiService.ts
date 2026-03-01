
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedPlugin } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateWPPlugin = async (prompt: string): Promise<GeneratedPlugin> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Lag en komplett, sikker og funksjonell WordPress plugin basert på denne beskrivelsen: ${prompt}. 
    
    DU MÅ FØLGE DISSE REGLENE STRENGT:
    1. Alle filer må starte med "defined( 'ABSPATH' ) || exit;".
    2. Bruk en unik 3-bokstavs prefiks for alle funksjoner og klasser.
    3. All output må escapes (esc_html, esc_attr).
    4. Bruk Nonces for alle datavalideringer.
    5. Lever koden som et JSON-objekt med filstruktur.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          prefix: { type: Type.STRING },
          description: { type: Type.STRING },
          files: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                path: { type: Type.STRING },
                content: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["path", "content", "description"]
            }
          }
        },
        required: ["name", "prefix", "description", "files"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Ingen respons fra AI");
  
  return JSON.parse(text) as GeneratedPlugin;
};
