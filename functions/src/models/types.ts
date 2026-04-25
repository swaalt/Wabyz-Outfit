/**
 * TypeScript Types for Cloud Functions
 * Extracted from main src/models/types.ts for Cloud Functions use
 */

/** Gemini AI analysis of a garment */
export interface GeminiClassificationResponse {
  type: string;
  color: string;
  category: string;
  season: string;
  occasions: string[];
  description: string;
}

/** Statistics for a garment usage */
export interface GarmentStats {
  timesUsed: number;
  lastUsedAt?: Date;
}

/** Garment/clothing item */
export interface Garment {
  id: string;
  uid: string;
  imageUrl: string;
  type: string;
  color: string;
  category: 'casual' | 'formal' | 'sportswear' | 'accessories' | 'other';
  season: 'spring' | 'summer' | 'fall' | 'winter' | 'all-season';
  occasions: string[];
  tags: string[];
  brand?: string;
  geminiAnalysis: GeminiClassificationResponse;
  addedAt: Date;
  stats: GarmentStats;
}

/** Gemini AI evaluation of an outfit */
export interface GeminiEvaluationResponse {
  score: {
    color: number;
    style: number;
    trends: number;
    context: number;
  };
  feedback: string;
  suggestions: string[];
  recommendations: string[];
}
