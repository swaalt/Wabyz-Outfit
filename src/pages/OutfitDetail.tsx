import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useOutfitStore } from '@/store/useOutfitStore'
import { useOutfits } from '@/hooks/useOutfits'
import { useAvatar } from '@/hooks/useAvatar'
import { AvatarRenderer } from '@/components/AvatarRenderer'
import ScoreBreakdown from '@/components/ScoreBreakdown'

const OutfitDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { outfits, closet, avatarConfig } = useOutfitStore()
  const { loadOutfits, toggleFavorite, deleteOutfit } = useOutfits()
  const { loadAvatarConfig } = useAvatar()

  useEffect(() => {
    loadOutfits()
    loadAvatarConfig()
  }, [])

  const outfit = outfits.find(o => o.id === id)
  const outfitGarments = outfit ? closet.filter(g => outfit.garments.includes(g.id)) : []

  if (!outfit) return (
    <div className="page-container">
      <p className="text-ios-secondary">Outfit not found.</p>
    </div>
  )

  const handleDelete = async () => {
    await deleteOutfit(outfit.id)
    navigate('/outfits')
  }

  return (
    <div className="page-container pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navigate('/outfits')} className="text-ios-blue font-medium">← Back</button>
        <div className="flex gap-3">
          <button onClick={() => toggleFavorite(outfit.id)} className="text-2xl">{outfit.isFavorite ? '❤️' : '🤍'}</button>
          <button onClick={handleDelete} className="text-ios-red font-medium">Delete</button>
        </div>
      </div>

      {/* Top: avatar + info */}
      <div className="flex gap-4 mb-6">
        {avatarConfig && (
          <AvatarRenderer config={avatarConfig} garments={outfitGarments} size={140} />
        )}
        <div className="flex-1">
          <h1 className="text-xl font-bold mb-1">{outfit.name}</h1>
          {outfit.context && (
            <span className="inline-block bg-ios-bg border border-ios-separator rounded-full px-3 py-1 text-xs capitalize mb-2">{outfit.context}</span>
          )}
          <p className="text-ios-secondary text-xs">
            {new Date(outfit.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Score */}
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-ios-secondary mb-2">AI SCORE</h2>
        <ScoreBreakdown score={outfit.score} />
      </div>

      {/* Feedback */}
      {outfit.feedback && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-ios-secondary mb-2">AI FEEDBACK</h2>
          <div className="bg-white rounded-ios p-4 shadow-sm">
            <p className="text-sm leading-relaxed">{outfit.feedback}</p>
          </div>
        </div>
      )}

      {/* Suggestions */}
      {outfit.suggestions && outfit.suggestions.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-ios-secondary mb-2">SUGGESTIONS</h2>
          <div className="bg-white rounded-ios p-4 shadow-sm space-y-2">
            {outfit.suggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-wabyz-primary mt-0.5">•</span>
                <p className="text-sm">{s}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {outfit.geminiEvaluation?.recommendations && outfit.geminiEvaluation.recommendations.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-ios-secondary mb-2">RECOMMENDATIONS</h2>
          <div className="bg-white rounded-ios p-4 shadow-sm space-y-2">
            {outfit.geminiEvaluation.recommendations.map((r, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-ios-blue mt-0.5">→</span>
                <p className="text-sm">{r}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Garments used */}
      {outfitGarments.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-ios-secondary mb-2">GARMENTS</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {outfitGarments.map(g => (
              <div key={g.id} className="bg-white rounded-ios overflow-hidden shadow-sm">
                <img src={g.imageUrl} alt={g.type} className="w-full h-20 object-cover" />
                <p className="text-xs text-center py-1 capitalize text-ios-secondary">{g.type}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default OutfitDetail
