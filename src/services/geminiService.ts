import { Place, Itinerary } from '../types';

export function getGeminiApiKey(): string {
  // Return dummy indicator or check if server has key configured
  try {
    const saved = localStorage.getItem('waypoint_gemini_key');
    if (saved && saved.trim()) return saved.trim();
  } catch {
    // ignore
  }
  return 'server-configured';
}

export function setGeminiApiKey(key: string): void {
  try {
    if (key.trim()) {
      localStorage.setItem('waypoint_gemini_key', key.trim());
    } else {
      localStorage.removeItem('waypoint_gemini_key');
    }
  } catch {
    // ignore
  }
}

export async function generatePlaceContextWithGemini(
  placeName: string,
  region: string,
  category: string
): Promise<{
  historicalNote: string;
  description: string;
  tags: string[];
  source: 'live_gemini' | 'offline_fallback';
}> {
  try {
    const response = await fetch('/api/place-context', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placeName, region, category })
    });
    const data = await response.json();
    return {
      historicalNote: data.historicalNote || `A culturally and historically significant site in ${region}.`,
      description: data.description || `An inspiring destination renowned for its scenic beauty and heritage value.`,
      tags: data.tags && data.tags.length > 0 ? data.tags : ['Photography Spot', 'Must-Book Ahead'],
      source: data.source || 'live_gemini'
    };
  } catch (err) {
    console.error('Client place context proxy error:', err);
    return getOfflinePlaceContext(placeName, region, category);
  }
}

function getOfflinePlaceContext(placeName: string, region: string, category: string) {
  return {
    historicalNote: `${placeName}, situated in the historic region of ${region}, holds deep regional heritage and architectural significance rooted in local traditions.`,
    description: `An exceptional ${category} destination offering memorable exploration, stunning landscapes, and rich cultural immersion.`,
    tags: ['Photography Spot', 'Must-Book Ahead', 'Half-Day Gem'],
    source: 'offline_fallback' as const
  };
}

export async function buildItineraryWithGemini(
  promptText: string,
  availablePlaces: Place[]
): Promise<{
  itinerary: Itinerary;
  source: 'live_gemini' | 'offline_fallback';
}> {
  try {
    const response = await fetch('/api/itinerary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ promptText, availablePlaces })
    });
    const data = await response.json();
    return {
      itinerary: data.itinerary || generateOfflineItinerary(promptText, availablePlaces),
      source: data.source || 'live_gemini'
    };
  } catch (err) {
    console.error('Client itinerary proxy error:', err);
    return {
      itinerary: generateOfflineItinerary(promptText, availablePlaces),
      source: 'offline_fallback'
    };
  }
}

function generateOfflineItinerary(promptText: string, availablePlaces: Place[]): Itinerary {
  const samplePlaces = availablePlaces.slice(0, 3);
  return {
    id: `local-itin-${Date.now()}`,
    title: `Custom Route: ${promptText.slice(0, 35)}...`,
    duration: '2 Days',
    seasonVibe: 'Regional Adventure',
    description: `Locally assembled itinerary for: "${promptText}".`,
    saved: true,
    aiGenerated: false,
    days: [
      {
        dayNumber: 1,
        title: 'Exploration Day 1',
        stops: samplePlaces.slice(0, 2).map(p => ({
          placeId: p.id,
          placeName: p.name,
          tip: `Arrive early morning to beat the crowds at ${p.region}.`
        }))
      },
      {
        dayNumber: 2,
        title: 'Exploration Day 2',
        stops: samplePlaces.slice(2, 3).map(p => ({
          placeId: p.id,
          placeName: p.name,
          tip: `Enjoy sunset vistas and local snacks nearby.`
        }))
      }
    ]
  };
}
