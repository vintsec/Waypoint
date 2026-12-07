import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = process.env.PORT || 3000;

  // Server-side API endpoint for place context generation
  app.post('/api/place-context', async (req, res) => {
    try {
      const { placeName, region, category } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.json({
          success: false,
          source: 'offline_fallback',
          historicalNote: `${placeName}, situated in the historic region of ${region}, holds deep regional heritage and architectural significance rooted in local traditions.`,
          description: `An exceptional ${category} destination offering memorable exploration, stunning landscapes, and rich cultural immersion.`,
          tags: ['Photography Spot', 'Must-Book Ahead', 'Half-Day Gem']
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Provide travel and historical field notes for the destination "${placeName}" in "${region}" (Category: ${category}). Return JSON with fields: historicalNote (string), description (string), tags (array of 3-4 short strings like "Monsoon Magic", "Sunrise Spot", "Architectural Marvel", "Kid-Friendly").`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              historicalNote: { type: Type.STRING },
              description: { type: Type.STRING },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['historicalNote', 'description', 'tags']
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error('No response from Gemini');
      const parsed = JSON.parse(text);
      res.json({
        success: true,
        source: 'live_gemini',
        historicalNote: parsed.historicalNote || `A culturally and historically significant site in ${region}.`,
        description: parsed.description || `An inspiring destination renowned for its scenic beauty and heritage value.`,
        tags: parsed.tags && parsed.tags.length > 0 ? parsed.tags : ['Photography Spot', 'Must-Book Ahead']
      });
    } catch (err) {
      console.error('Server place-context error:', err);
      res.json({
        success: false,
        source: 'offline_fallback',
        historicalNote: `${req.body?.placeName || 'Destination'} in ${req.body?.region || 'Region'} holds deep regional heritage.`,
        description: `An inspiring destination offering memorable exploration.`,
        tags: ['Photography Spot', 'Must-Book Ahead']
      });
    }
  });

  // Server-side API endpoint for itinerary generation
  app.post('/api/itinerary', async (req, res) => {
    const promptText = req.body?.promptText || '';
    const availablePlaces = req.body?.availablePlaces || [];
    try {
      const apiKey = process.env.GEMINI_API_KEY;

      const catalogSummary = (availablePlaces || [])
        .map((p: any) => `- ID: ${p.id}, Name: ${p.name}, Region: ${p.region}, Category: ${p.category}`)
        .join('\n');

      if (!apiKey) {
        return res.json({
          success: false,
          source: 'offline_fallback',
          itinerary: {
            id: `local-itin-${Date.now()}`,
            title: `Custom Route: ${String(promptText || '').slice(0, 35)}...`,
            duration: '2 Days',
            seasonVibe: 'Regional Adventure',
            description: `Locally assembled itinerary for: "${promptText}".`,
            saved: true,
            aiGenerated: false,
            days: [
              {
                dayNumber: 1,
                title: 'Exploration Day 1',
                stops: [
                  { placeName: availablePlaces?.[0]?.name || 'Exploration Spot', tip: 'Arrive early morning.' }
                ]
              }
            ]
          }
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are an expert travel curator for Waypoint. Create a custom travel itinerary based on the user prompt: "${promptText}".
Choose from our verified catalog places where possible:
${catalogSummary}

Return valid JSON with structure:
{
  "title": "string",
  "duration": "string (e.g. 2 Days)",
  "seasonVibe": "string (e.g. Monsoon Magic)",
  "description": "string",
  "days": [
    {
      "dayNumber": number,
      "title": "string",
      "stops": [
        {
          "placeId": "matching catalog place ID or leave empty if custom",
          "placeName": "string",
          "tip": "practical tip"
        }
      ]
    }
  ]
}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              duration: { type: Type.STRING },
              seasonVibe: { type: Type.STRING },
              description: { type: Type.STRING },
              days: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    dayNumber: { type: Type.NUMBER },
                    title: { type: Type.STRING },
                    stops: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          placeId: { type: Type.STRING },
                          placeName: { type: Type.STRING },
                          tip: { type: Type.STRING }
                        },
                        required: ['placeName', 'tip']
                      }
                    }
                  },
                  required: ['dayNumber', 'title', 'stops']
                }
              }
            },
            required: ['title', 'duration', 'seasonVibe', 'description', 'days']
          }
        }
      });

      const text = response.text;
      if (!text) throw new Error('No response from Gemini itinerary');
      const parsed = JSON.parse(text);
      const newItinerary = {
        id: `ai-itin-${Date.now()}`,
        title: parsed.title || 'Custom Gemini Itinerary',
        duration: parsed.duration || '2 Days',
        seasonVibe: parsed.seasonVibe || 'Custom Exploration',
        description: parsed.description || promptText,
        saved: true,
        aiGenerated: true,
        days: parsed.days || []
      };
      res.json({ success: true, source: 'live_gemini', itinerary: newItinerary });
    } catch (err) {
      console.error('Server itinerary error:', err);
      res.json({
        success: false,
        source: 'offline_fallback',
        itinerary: {
          id: `local-itin-${Date.now()}`,
          title: `Custom Route: ${String(promptText || '').slice(0, 35)}...`,
          duration: '2 Days',
          seasonVibe: 'Regional Adventure',
          description: `Locally assembled itinerary for: "${promptText}".`,
          saved: true,
          aiGenerated: false,
          days: [
            {
              dayNumber: 1,
              title: 'Exploration Day 1',
              stops: [{ placeName: 'Expedition Stop', tip: 'Arrive early.' }]
            }
          ]
        }
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Waypoint server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
