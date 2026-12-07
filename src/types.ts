export type CategoryType = 'trek' | 'museum' | 'landmark' | 'park' | 'getaway';

export type DifficultyType = string;

export interface ReviewItem {
  id: string;
  author: string;
  rating: number; // 0.5 - 5.0
  date: string;
  comment: string;
  tags: string[];
  photos?: string[];
}

export interface Place {
  id: string;
  name: string;
  region: string;
  country: string;
  category: CategoryType;
  difficulty: DifficultyType;
  duration: string;
  microExploration: boolean;
  bestMonths: number[]; // 0 = Jan, 11 = Dec
  seasonLabel: string;
  lat: number;
  lng: number;
  posterBg: string; // gradient or color
  imageUrl?: string;
  ratingAvg: number;
  ratingCount: number;
  tagline: string;
  description: string;
  historicalNote: string;
  monthlyRatings?: number[]; // 12 numbers representing interest/rating score per month for chart
  reviews: ReviewItem[];
}

export interface VisitLog {
  id: string;
  placeId: string;
  destinationId?: string;
  placeName: string;
  region: string;
  date: string;
  season: string;
  rating: number; // 0.5 - 5.0
  tags: string[];
  photos: string[];
  comment: string;
  favorite: boolean;
  createdAt: string;
  source?: string;
}

export interface ItineraryStop {
  placeId?: string;
  placeName: string;
  tip: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  stops: ItineraryStop[];
}

export interface Itinerary {
  id: string;
  title: string;
  duration: string;
  seasonVibe: string;
  description: string;
  days: ItineraryDay[];
  saved: boolean;
  aiGenerated?: boolean;
}

export interface BucketItem {
  placeId: string;
  addedAt: string;
}

export interface PassportStamp {
  id: string;
  placeId: string;
  placeName: string;
  region: string;
  date: string;
  season: string;
  rating: number;
  stampColor: string;
}

export type ActiveTab = 'discover' | 'passport' | 'bucket' | 'itineraries';
