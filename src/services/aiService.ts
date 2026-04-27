import { GoogleGenAI, Type } from "@google/genai";
import { Country, State, City, Venue } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function fetchAIDiscovery(query: string): Promise<{
  countries?: Country[];
  states?: State[];
  cities?: City[];
  venues?: Venue[];
  type: 'countries' | 'states' | 'cities' | 'venues';
}> {
  const prompt = `You are a world-class travel curator for "Wandering Scenes", a premium travel app. 
  The user is searching for: "${query}".
  
  Based on the query, determine what they are looking for (List of Countries, States in a country, Cities in a state, or Venues in a city).
  Return a structured JSON object.
  
  Rules:
  1. If query is broad (e.g. "Asia", "Europe"), return a list of 6-8 interesting countries.
  2. If query is a country (e.g. "Japan", "Dubai"), return 4-6 states or major regions.
  3. If query is a state/region, return 4-6 cities.
  4. If query is a city, return 6-8 venues (Hotels, Sights, Restaurants). For Hotels and Sights, ALWAYS provide a "gallery" array with 4-5 additional high-quality Unsplash URLs.
  5. ALWAYS provide high-quality image URLs related to the specific place.
  6. MAINTAIN a premium, poetic, and vintage tone in descriptions.
  
  JSON Structure:
  {
    "type": "countries" | "states" | "cities" | "venues",
    "data": [...] // Array of objects matching the type
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          data: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                continent: { type: Type.STRING }, // Only for countries
                countryId: { type: Type.STRING }, // Only for states
                stateId: { type: Type.STRING }, // Only for cities
                cityId: { type: Type.STRING }, // Only for venues
                image: { type: Type.STRING },
                gallery: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING } 
                },
                description: { type: Type.STRING },
                category: { type: Type.STRING }, // Only for venues: 'Hotel' | 'Sight' | 'Restaurant'
                rating: { type: Type.NUMBER }, // Only for venues
                priceLevel: { type: Type.NUMBER }, // Only for venues: 1-4
                price: { type: Type.STRING }, // Only for venues: e.g. "$450"
                lat: { type: Type.NUMBER }, // Only for venues
                lng: { type: Type.NUMBER }, // Only for venues
                moods: { type: Type.ARRAY, items: { type: Type.STRING } } // Only for venues: e.g. ["Romantic", "Modern", "Vibrant"]
              },
              required: ["id", "name", "image", "description"]
            }
          }
        },
        required: ["type", "data"]
      }
    }
  });

  const result = JSON.parse(response.text || "{}");
  
  return {
    type: result.type,
    countries: result.type === 'countries' ? result.data : undefined,
    states: result.type === 'states' ? result.data : undefined,
    cities: result.type === 'cities' ? result.data : undefined,
    venues: result.type === 'venues' ? result.data : undefined,
  };
}

export async function fetchExploreHotels(location: string): Promise<Venue[]> {
  const prompt = `Research and provide a diverse list of EXCEPTIONAL and REAL hotels in ${location}. 
  I need a comprehensive list of at least 20-30 high-quality hotels ranging from boutique stays to ultra-luxury palaces and hidden gems.
  
  For each hotel, provide:
  1. Name and precise description.
  2. Real price estimates (e.g. "$600").
  3. Real rating (1.0 to 5.0).
  4. Best possible high-quality photo URL (professional photography style).
  5. Gallery of 4 additional photos (Unsplash or direct official image links if reliable).
  6. Coordinates (lat/lng).
  7. Mood tags.
  
  Return ONLY a valid JSON array of Venues.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            cityId: { type: Type.STRING },
            name: { type: Type.STRING },
            image: { type: Type.STRING },
            gallery: { type: Type.ARRAY, items: { type: Type.STRING } },
            category: { type: Type.STRING, enum: ["Hotel"] },
            rating: { type: Type.NUMBER },
            priceLevel: { type: Type.NUMBER },
            price: { type: Type.STRING },
            description: { type: Type.STRING },
            lat: { type: Type.NUMBER },
            lng: { type: Type.NUMBER },
            moods: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["id", "name", "image", "description", "rating", "priceLevel"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse hotels:", e);
    return [];
  }
}

export interface ItineraryOptions {
  location: string;
  mood?: string;
  budget?: 'Budget' | 'Moderate' | 'Luxury' | 'Ultra-Luxury';
  preferences?: string[];
  duration?: number;
  companions?: string;
}

export async function* generateItineraryStream(options: ItineraryOptions | string): AsyncGenerator<string> {
  let prompt: string;
  
  if (typeof options === 'string') {
    prompt = options;
  } else {
    prompt = `Plan a highly personalized, poetic, and detailed ${options.duration || 3}-day travel odyssey for "${options.location}".
    
    Traveler Profile:
    - Mood/Vibe: ${options.mood || 'Magical & Ethereal'}
    - Budget: ${options.budget || 'Bespoke'}
    - Interests: ${options.preferences?.join(', ') || 'Hidden gems, local culture, and high-end aesthetics'}
    - Traveling with: ${options.companions || 'Solitary Wanderer'}
    
    Structure it Day by Day. For each day:
    1. Morning: A sophisticated breakfast spot or early scene.
    2. Afternoon: An immersive cultural or visual experience.
    3. Evening: A refined dining experience and a night-time wonder.
    
    Style Guidelines:
    - "Vogue Travel" tone: sophisticated and sharp.
    - Focus on sensory impact.
    - Pro-Tips: 1 per day.
    - Markdown with clear sections.`;
  }

  const response = await ai.models.generateContentStream({
    model: "gemini-3-flash-preview",
    contents: [{ role: 'user', parts: [{ text: prompt }] }]
  });

  for await (const chunk of response) {
    if (chunk.text) {
      yield chunk.text;
    }
  }
}

export async function generateItinerary(options: ItineraryOptions): Promise<string> {
  const prompt = `Plan a highly personalized, poetic, and detailed ${options.duration || 3}-day travel odyssey for "${options.location}".
    
    Traveler Profile:
    - Mood/Vibe: ${options.mood || 'Magical & Ethereal'}
    - Budget: ${options.budget || 'Bespoke'}
    - Interests: ${options.preferences?.join(', ') || 'Hidden gems, local culture, and high-end aesthetics'}
    - Traveling with: ${options.companions || 'Solitary Wanderer'}
    
    Structure it Day by Day.
    Style Guidelines:
    - Use a "Vogue Travel" tone.
    - Be concise but evocative.
    - Markdown headings and bullets.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ role: 'user', parts: [{ text: prompt }] }]
  });
  return response.text || "";
}
