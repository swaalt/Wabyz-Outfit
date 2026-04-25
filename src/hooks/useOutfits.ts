import { useAuthStore } from '@/store/useAuthStore'
import { useOutfitStore } from '@/store/useOutfitStore'
import * as FirestoreService from '@/services/firestore'
import { evaluateOutfit } from '@/services/gemini'
import type { Outfit, GeminiEvaluationResponse } from '@/models/types'

export interface UseOutfitsReturn {
  outfits: Outfit[]
  isLoading: boolean
  loadOutfits: () => Promise<void>
  createOutfit: (name: string, garmentIds: string[], context?: string) => Promise<Outfit>
  deleteOutfit: (outfitId: string) => Promise<void>
  toggleFavorite: (outfitId: string) => Promise<void>
}

const fallbackEval: GeminiEvaluationResponse = {
  score: { color: 70, style: 70, trends: 70, context: 70 },
  feedback: 'Unable to evaluate',
  suggestions: [],
  recommendations: [],
}

export const useOutfits = (): UseOutfitsReturn => {
  const user = useAuthStore((state) => state.user)
  const uid = user?.uid ?? ''

  const outfits = useOutfitStore((state) => state.outfits)
  const closet = useOutfitStore((state) => state.closet)
  const setOutfits = useOutfitStore((state) => state.setOutfits)
  const addOutfitToStore = useOutfitStore((state) => state.addOutfit)
  const updateOutfitInStore = useOutfitStore((state) => state.updateOutfit)
  const removeOutfitFromStore = useOutfitStore((state) => state.removeOutfit)

  const loadOutfits = async (): Promise<void> => {
    if (!uid) return
    const data = await FirestoreService.getOutfits(uid)
    setOutfits(data)
  }

  const createOutfit = async (
    name: string,
    garmentIds: string[],
    context?: string,
  ): Promise<Outfit> => {
    if (!uid) throw new Error('User not authenticated')

    // 1. Get full Garment objects from store
    const garments = closet.filter((g) => garmentIds.includes(g.id))

    // 2. Evaluate outfit with Gemini (fallback if unavailable)
    let evaluation: GeminiEvaluationResponse
    try {
      evaluation = await evaluateOutfit(garments, context)
    } catch {
      evaluation = fallbackEval
    }

    // 3. Calculate overall score
    const overallScore = Math.round(
      (evaluation.score.color +
        evaluation.score.style +
        evaluation.score.trends +
        evaluation.score.context) /
        4,
    )

    // 4. Build Outfit object
    const newOutfit: Omit<Outfit, 'id'> = {
      uid,
      name,
      garments: garmentIds,
      score: {
        color: evaluation.score.color,
        style: evaluation.score.style,
        trends: evaluation.score.trends,
        context: evaluation.score.context,
        overall: overallScore,
      },
      feedback: evaluation.feedback,
      suggestions: evaluation.suggestions,
      context: context ?? 'casual',
      isFavorite: false,
      usedCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      geminiEvaluation: {
        score: evaluation.score,
        feedback: evaluation.feedback,
        suggestions: evaluation.suggestions,
        recommendations: evaluation.recommendations ?? [],
        raw: JSON.stringify(evaluation),
      },
    }

    // 5. Save to Firestore
    const newId = await FirestoreService.addOutfit(uid, newOutfit)

    // 6. Build complete Outfit with ID
    const createdOutfit: Outfit = { ...newOutfit, id: newId }

    // 7. Add to local store
    addOutfitToStore(createdOutfit)

    return createdOutfit
  }

  const deleteOutfit = async (outfitId: string): Promise<void> => {
    if (!uid) return
    await FirestoreService.deleteOutfit(uid, outfitId)
    removeOutfitFromStore(outfitId)
  }

  const toggleFavorite = async (outfitId: string): Promise<void> => {
    if (!uid) return
    const current = outfits.find((o) => o.id === outfitId)
    if (!current) return
    const updated: Outfit = { ...current, isFavorite: !current.isFavorite }
    await FirestoreService.updateOutfit(uid, outfitId, { isFavorite: updated.isFavorite })
    updateOutfitInStore(outfitId, updated)
  }

  return {
    outfits,
    isLoading: false,
    loadOutfits,
    createOutfit,
    deleteOutfit,
    toggleFavorite,
  }
}
