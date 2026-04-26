import { useMemo } from 'react'
import { suggestBetterCombos, detectMissingPieces } from '@/services/recommendations'
import type { Outfit, Garment } from '@/models/types'

interface RecommendationPanelProps {
  outfit: Outfit
  closet: Garment[]
}

const RecommendationPanel = ({ outfit, closet }: RecommendationPanelProps) => {
  const missingPieces = useMemo(() => detectMissingPieces(
    closet.filter(g => outfit.garments.includes(g.id))
  ), [outfit, closet])

  const betterCombos = useMemo(() => suggestBetterCombos(closet, outfit), [closet, outfit])

  const hasRecommendations = outfit.geminiEvaluation?.recommendations?.length > 0
  const hasMissing = missingPieces.length > 0
  const hasCombos = betterCombos.length > 0

  if (!hasRecommendations && !hasMissing && !hasCombos) return null

  return (
    <div className="space-y-4">
      {/* Gemini recommendations */}
      {hasRecommendations && (
        <div>
          <h2 className="text-sm font-semibold text-ios-secondary mb-2">✨ AI RECOMMENDATIONS</h2>
          <div className="bg-white rounded-ios p-4 shadow-sm space-y-2">
            {outfit.geminiEvaluation.recommendations.map((rec, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-wabyz-primary mt-0.5 text-sm">→</span>
                <p className="text-sm">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Missing pieces */}
      {hasMissing && (
        <div>
          <h2 className="text-sm font-semibold text-ios-secondary mb-2">🧩 WHAT'S MISSING</h2>
          <div className="bg-white rounded-ios p-4 shadow-sm space-y-2">
            {missingPieces.map((piece, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-ios-blue mt-0.5 text-sm">+</span>
                <p className="text-sm">Consider adding {piece}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Better combos */}
      {hasCombos && (
        <div>
          <h2 className="text-sm font-semibold text-ios-secondary mb-2">🔄 TRY THESE COMBOS</h2>
          <div className="space-y-2">
            {betterCombos.map((combo, i) => (
              <div key={i} className="bg-white rounded-ios p-3 shadow-sm flex items-center gap-2">
                <span className="text-ios-secondary text-xs w-4">{i + 1}.</span>
                <div className="flex gap-1 flex-1">
                  {combo.map(g => (
                    <div key={g.id} className="flex flex-col items-center">
                      <img src={g.imageUrl} alt={g.type} className="w-10 h-10 object-cover rounded" />
                      <span className="text-xs text-ios-secondary capitalize mt-0.5">{g.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default RecommendationPanel
