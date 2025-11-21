import { GoogleGenAI } from "@google/genai";

// Helper to get API key safely from the window polyfill in index.html
const getApiKey = () => {
  if (window.process && window.process.env && window.process.env.API_KEY) {
    return window.process.env.API_KEY;
  }
  return '';
};

export const generatePropertyDescription = async (
  type,
  bedrooms,
  bathrooms,
  size,
  location,
  price,
  highlights,
  language
) => {
  const apiKey = getApiKey();
  if (!apiKey) {
    console.warn("No API Key provided for Gemini. Edit index.html to add it.");
    return "AI generation unavailable. Please set your API KEY in index.html.";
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
    return "Error generating description. Please check your API Key or try again.";
  }
};