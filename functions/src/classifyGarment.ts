import { https } from 'firebase-functions'
import { GoogleGenerativeAI } from '@google/generative-ai'
import type { GeminiClassificationResponse } from './models/types'

export const classifyGarment = https.onCall<{ imageUrl: string }>(
  async (request) => {
    // Verificar autenticación
    if (!request.auth) {
      throw new https.HttpsError(
        'unauthenticated',
        'User must be authenticated'
      )
    }

    const { imageUrl } = request.data

    try {
      // Fetch imagen desde URL
      const imageResponse = await fetch(imageUrl)
      const imageData = await imageResponse.arrayBuffer()
      const base64 = Buffer.from(imageData).toString('base64')

      // Inicializar Gemini
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

      // Llamar Gemini Vision API
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

      const result = await model.generateContent([
        {
          inlineData: {
            data: base64,
            mimeType: 'image/jpeg',
          },
        },
        {
          text: `Analyze this clothing item and provide a JSON response with the following fields:
{
  "type": "the type of clothing (e.g., t-shirt, jeans, blazer, shoes, dress, sweater)",
  "color": "primary color of the item",
  "category": "one of: casual, formal, sportswear, accessories, other",
  "season": "one of: spring, summer, fall, winter, all-season",
  "occasions": ["array", "of", "suitable", "occasions"],
  "description": "1-2 sentence description of the item"
}

For occasions, choose from: casual, work, date, gym, beach, party, formal, travel, outdoor, home, night, brunch, sports, business.
Return ONLY valid JSON, no other text.`,
        },
      ])

      const responseText =
        result.response.candidates?.[0]?.content?.parts?.[0]?.text || '{}'

      // Parse JSON
      const classification = JSON.parse(responseText) as GeminiClassificationResponse

      return classification
    } catch (error) {
      console.error('Gemini classification error:', error)
      throw new https.HttpsError(
        'internal',
        'Failed to classify garment'
      )
    }
  }
)
