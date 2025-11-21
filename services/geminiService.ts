import { GoogleGenAI } from "@google/genai";
import { PropertyType } from "../types";

// Helper to get API key safely
const getApiKey = () => process.env.API_KEY || '';

export const generatePropertyDescription = async (
  type: PropertyType,
  bedrooms: number,
  bathrooms: number,
  size: number,
  location: string,
  price: number,
  highlights: string,
  language: 'en' | 'es'
): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("No API Key provided for Gemini.");
    return "AI generation unavailable without API Key.";
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    Act as a professional real estate copywriter. Write a compelling and attractive property description for a listing.
    Language: ${language === 'en' ? 'English' : 'Spanish'}
    
    Details:
    - Type: ${type}
    - Bedrooms: ${bedrooms}
    - Bathrooms: ${bathrooms}
    - Size: ${size} sq ft / m²
    - Location: ${location}
    - Price: ${price}
    - Key Highlights: ${highlights}
    
    Keep it under 150 words. Focus on the lifestyle and benefits.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Error generating description:", error);
    return "Error generating description. Please try again.";
  }
};