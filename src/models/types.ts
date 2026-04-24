/**
 * TypeScript Types and Interfaces for Wabyz Outfit
 * Defines all domain models for the application
 */

// ============================================================================
// USER PROFILE
// ============================================================================

/** Avatar configuration preferences for a user */
export interface AvatarConfig {
  gender: 'neutral' | 'masculine' | 'feminine';
  skinTone: 'light' | 'medium' | 'dark';
  hairColor: string;
  hairStyle: 'short' | 'long' | 'curly' | 'straight';
  eyes: string;
  style: 'minimal' | 'colorful' | 'vintage' | 'modern';
  mode2D: boolean;
  mode3DEnabled: boolean;
  lastUpdatedAt: Date;
}

/** User profile information */
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  createdAt: Date;
  avatarConfig: AvatarConfig;
  preferredStyle: 'minimal' | 'colorful' | 'vintage' | 'modern';
}

// ============================================================================
// GARMENTS
// ============================================================================

/** Statistics for a garment usage */
export interface GarmentStats {
  timesUsed: number;
  lastUsedAt?: Date;
}

/** Gemini AI analysis of a garment */
export interface GeminiClassificationResponse {
  type: string;
  color: string;
  category: string;
  season: string;
  occasions: string[];
  description: string;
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

// ============================================================================
// OUTFITS
// ============================================================================

/** Score breakdown for an outfit */
export interface OutfitScore {
  color: number;
  style: number;
  trends: number;
  context: number;
  overall: number;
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

/** Gemini evaluation result for an outfit */
export interface OutfitGeminiEvaluation {
  score: {
    color: number;
    style: number;
    trends: number;
    context: number;
  };
  feedback: string;
  suggestions: string[];
  recommendations: string[];
  raw: string;
}

/** Outfit combination */
export interface Outfit {
  id: string;
  uid: string;
  name: string;
  garments: string[];
  avatarUrl?: string;
  score: OutfitScore;
  feedback: string;
  suggestions: string[];
  context?: string;
  collectionId?: string;
  isFavorite: boolean;
  usedCount: number;
  lastWornAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  geminiEvaluation: OutfitGeminiEvaluation;
}

// ============================================================================
// COLLECTIONS
// ============================================================================

/** Automatic collection criteria */
export interface CollectionCriteria {
  season?: string;
  context?: string;
  minScore?: number;
  createdBy: 'user' | 'system';
}

/** Collection of outfits */
export interface Collection {
  id: string;
  uid: string;
  name: string;
  type: 'manual' | 'auto';
  description?: string;
  outfits: string[];
  criteria?: CollectionCriteria;
  sortOrder: 'score' | 'date' | 'used' | 'favorite';
  createdAt: Date;
  updatedAt: Date;
}
