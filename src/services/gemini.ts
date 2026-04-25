import type {
  GeminiClassificationResponse,
  GeminiEvaluationResponse,
  Garment,
} from '@/models/types'

/**
 * Classifies a garment by sending its image URL to the Cloud Function
 * @param imageUrl - URL of the garment image
 * @returns Classification response with garment attributes
 */
export const classifyGarment = async (
  imageUrl: string
): Promise<GeminiClassificationResponse> => {
  const response = await fetch(
    `${import.meta.env.VITE_CLOUD_FUNCTION_URL}/classifyGarment`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ imageUrl }),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to classify garment')
  }

  return response.json() as Promise<GeminiClassificationResponse>
}

/**
 * Evaluates an outfit by analyzing its garments using the Cloud Function
 * @param garments - Array of garment objects to evaluate
 * @param context - Optional context (occasion, season, etc.)
 * @returns Evaluation response with scores and recommendations
 */
export const evaluateOutfit = async (
  garments: Garment[],
  context?: string
): Promise<GeminiEvaluationResponse> => {
  const response = await fetch(
    `${import.meta.env.VITE_CLOUD_FUNCTION_URL}/evaluateOutfit`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ garments, context }),
    }
  )

  if (!response.ok) {
    throw new Error('Failed to evaluate outfit')
  }

  return response.json() as Promise<GeminiEvaluationResponse>
}
