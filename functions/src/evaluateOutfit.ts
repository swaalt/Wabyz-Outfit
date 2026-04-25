import { https } from 'firebase-functions'
import { GoogleGenerativeAI } from '@google/generative-ai'
import type { Garment, GeminiEvaluationResponse } from './models/types'

export const evaluateOutfit = https.onCall<{
  garments: Garment[]
  context?: string
}>(async (request) => {
  // Verificar autenticación
  if (!request.auth) {
    throw new https.HttpsError(
      'unauthenticated',
      'User must be authenticated'
    )
  }

  const { garments, context: outfitContext } = request.data

  try {
    // Formatear descripción de prendas para Gemini
    const garmentDescriptions = garments
      .map(
        (g) =>
          `- ${g.type} (${g.color}, ${g.category}, ${g.season}): ${g.geminiAnalysis?.description || 'N/A'}`
      )
      .join('\n')

    // Inicializar Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

    const prompt = `You are a fashion expert. Evaluate this outfit and provide a JSON response:

Outfit pieces:
${garmentDescriptions}

${outfitContext ? `Outfit context: ${outfitContext}` : ''}

Provide a JSON response with:
{
  "score": {
    "color": 0-100 score for color harmony,
    "style": 0-100 score for style coherence,
    "trends": 0-100 score for trend alignment,
    "context": 0-100 score for context appropriateness
  },
  "feedback": "2-3 sentence overall assessment",
  "suggestions": ["specific", "improvement", "suggestions"],
  "recommendations": ["outfit", "ideas", "with", "these", "pieces"]
}

Focus on:
- Color harmony (complementary, contrast, matching tones)
- Style coherence (all pieces fit same aesthetic)
- Current fashion trends
- Appropriateness for stated context

Return ONLY valid JSON, no other text.`

    const result = await model.generateContent(prompt)

    const responseText =
      result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
    const evaluation = JSON.parse(responseText) as GeminiEvaluationResponse

    return evaluation
  } catch (error) {
    console.error('Gemini evaluation error:', error)
    throw new https.HttpsError(
      'internal',
      'Failed to evaluate outfit'
    )
  }
})
